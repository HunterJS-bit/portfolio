'use client';

import { useActionState } from 'react';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { submitContactForm, type ContactState } from '@/app/contact/actions';
import { WORK_TYPES } from '@/lib/contact-options';
import { site } from '@/lib/site';

const initialState: ContactState = {};

const fieldClass =
  'w-full rounded-xl border bg-muted/50 px-4 py-3 text-sm outline-none transition-all focus:border-foreground/40 focus:ring-2 focus:ring-foreground/10';

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="flex items-center gap-1 text-xs text-red-500">
      <AlertCircle className="h-3 w-3" /> {message}
    </p>
  );
}

export function ContactForm({ className = '' }: { className?: string }) {
  const [state, formAction, isPending] = useActionState(submitContactForm, initialState);

  if (state.success) {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-2xl border border-green-500/20 bg-green-500/10 p-8 text-center ${className}`}
        role="status"
        aria-live="polite"
      >
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10">
          <CheckCircle2 className="h-8 w-8 text-green-500" />
        </div>
        <h3 className="mb-2 text-2xl font-medium">Message sent</h3>
        <p className="max-w-sm text-muted-foreground">{state.message}</p>
        <a
          href={`mailto:${site.email}`}
          className="mt-6 text-sm font-medium underline underline-offset-4"
        >
          Email me directly instead
        </a>
      </div>
    );
  }

  return (
    <form action={formAction} className={`space-y-5 ${className}`}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            defaultValue={state.values?.name}
            placeholder="Your name"
            aria-invalid={state.errors?.name ? true : undefined}
            aria-describedby={state.errors?.name ? 'name-error' : undefined}
            className={`${fieldClass} ${state.errors?.name ? 'border-red-500' : 'border-border'}`}
          />
          <FieldError id="name-error" message={state.errors?.name?.[0]} />
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            defaultValue={state.values?.email}
            placeholder="you@company.com"
            aria-invalid={state.errors?.email ? true : undefined}
            aria-describedby={state.errors?.email ? 'email-error' : undefined}
            className={`${fieldClass} ${state.errors?.email ? 'border-red-500' : 'border-border'}`}
          />
          <FieldError id="email-error" message={state.errors?.email?.[0]} />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="workType" className="text-sm font-medium">
          What kind of conversation is this?
        </label>
        <select
          id="workType"
          name="workType"
          defaultValue={state.values?.workType || 'Contract / consulting'}
          className={`${fieldClass} border-border`}
        >
          {WORK_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          defaultValue={state.values?.message}
          placeholder="What are you building, and where do you need help?"
          aria-invalid={state.errors?.message ? true : undefined}
          aria-describedby={state.errors?.message ? 'message-error' : undefined}
          className={`${fieldClass} resize-none ${
            state.errors?.message ? 'border-red-500' : 'border-border'
          }`}
        />
        <FieldError id="message-error" message={state.errors?.message?.[0]} />
      </div>

      {/* Honeypot: hidden from users and assistive technology. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="company_website">Company website</label>
        <input
          id="company_website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-foreground px-6 py-4 font-medium text-background transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isPending ? (
          'Sending…'
        ) : (
          <>
            Send message
            <Send className="h-4 w-4" />
          </>
        )}
      </button>

      {state.message && !state.success && (
        <p className="text-sm text-red-500" role="alert" aria-live="polite">
          {state.message}
        </p>
      )}

      <p className="text-center text-xs text-muted-foreground">
        Goes straight to my inbox. No newsletter, no tracking.
      </p>
    </form>
  );
}
