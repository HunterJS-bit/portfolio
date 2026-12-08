'use server';

import { z } from 'zod';
import { WORK_TYPES } from '@/lib/contact-options';
import { site } from '@/lib/site';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100, 'Name is too long'),
  email: z.email('Please enter a valid email address'),
  workType: z.enum(WORK_TYPES).default('Something else'),
  message: z
    .string()
    .trim()
    .min(20, 'Please add a little more detail (at least 20 characters)')
    .max(5000, 'Message is too long'),
  // Honeypot: real users never fill this in.
  company_website: z.string().max(0).optional().or(z.literal('')),
});

export type ContactState = {
  success?: boolean;
  errors?: {
    name?: string[];
    email?: string[];
    workType?: string[];
    message?: string[];
  };
  message?: string;
  values?: {
    name?: string;
    email?: string;
    workType?: string;
    message?: string;
  };
};

export async function submitContactForm(
  _prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  const raw = {
    name: String(formData.get('name') ?? ''),
    email: String(formData.get('email') ?? ''),
    workType: String(formData.get('workType') ?? ''),
    message: String(formData.get('message') ?? ''),
    company_website: String(formData.get('company_website') ?? ''),
  };

  const validatedFields = contactSchema.safeParse(raw);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      values: {
        name: String(raw.name ?? ''),
        email: String(raw.email ?? ''),
        workType: String(raw.workType ?? ''),
        message: String(raw.message ?? ''),
      },
    };
  }

  // Silently accept honeypot submissions so bots do not retry.
  if (raw.company_website) {
    return { success: true, message: 'Thanks for reaching out!' };
  }

  const { name, email, workType, message } = validatedFields.data;

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || site.email;
  const from = process.env.CONTACT_FROM_EMAIL || 'contact@markobuilds.dev';

  if (!apiKey) {
    console.error('Contact form: RESEND_API_KEY is not configured.');
    return {
      success: false,
      message: `The contact form is not configured to send email yet. Please email me directly at ${site.email}.`,
      values: { name, email, workType, message },
    };
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `[${workType}] New enquiry from ${name}`,
        text: [`Name: ${name}`, `Email: ${email}`, `Type of work: ${workType}`, '', message].join(
          '\n'
        ),
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error('Contact form: Resend rejected the message.', detail);
      return {
        success: false,
        message: `Something went wrong while sending your message. Please email me directly at ${site.email}.`,
        values: { name, email, workType, message },
      };
    }
  } catch (error) {
    console.error('Contact form: failed to reach Resend.', error);
    return {
      success: false,
      message: `Something went wrong while sending your message. Please email me directly at ${site.email}.`,
      values: { name, email, workType, message },
    };
  }

  return {
    success: true,
    message: `Thanks, ${name}! Your message is on its way. I usually reply within two business days.`,
  };
}
