/**
 * Server-only helper for sending transactional email through Cloudflare Email Sending.
 *
 * Cloudflare's `env.EMAIL.send()` binding only exists inside a Worker, so this
 * app (deployed on Dokploy) uses the equivalent REST API instead.
 * Docs: https://developers.cloudflare.com/email-service/api/send-emails/rest-api/
 */

const CLOUDFLARE_API_BASE = 'https://api.cloudflare.com/client/v4';

type SendEmailInput = {
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
};

type EmailConfig = {
  accountId: string;
  apiToken: string;
  to: string;
  from: string;
};

type CloudflareError = {
  code: number;
  message: string;
};

type CloudflareSendResponse = {
  success: boolean;
  errors?: CloudflareError[];
  result?: {
    message_id?: string;
  } | null;
};

export class EmailNotConfiguredError extends Error {
  constructor() {
    super('Cloudflare Email Sending is not configured.');
    this.name = 'EmailNotConfiguredError';
  }
}

/**
 * Reads and validates the required email configuration from the environment.
 * Every value must be provided explicitly; there are no hard-coded fallbacks.
 */
function getEmailConfig(): EmailConfig {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const apiToken = process.env.CLOUDFLARE_EMAIL_API_TOKEN;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!accountId || !apiToken || !to || !from) {
    throw new EmailNotConfiguredError();
  }

  return { accountId, apiToken, to, from };
}

/**
 * Sends a single email via Cloudflare Email Sending's REST API.
 * Throws when required environment variables are missing or Cloudflare rejects the request.
 */
export async function sendEmail({
  subject,
  text,
  html,
  replyTo,
}: SendEmailInput): Promise<string | undefined> {
  const { accountId, apiToken, to, from } = getEmailConfig();

  const response = await fetch(
    `${CLOUDFLARE_API_BASE}/accounts/${encodeURIComponent(accountId)}/email/sending/send`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        to,
        from,
        subject,
        text,
        ...(html ? { html } : {}),
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    }
  );

  const payload = (await response.json().catch(() => null)) as CloudflareSendResponse | null;

  if (!response.ok || !payload?.success) {
    const detail =
      payload?.errors?.map((error) => `${error.code}: ${error.message}`).join(', ') ||
      `HTTP ${response.status}`;
    throw new Error(`Cloudflare Email Sending rejected the message (${detail}).`);
  }

  return payload.result?.message_id;
}
