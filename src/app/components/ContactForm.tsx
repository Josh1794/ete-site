'use client';

import { useEffect, useRef, useTransition, type FormEvent } from 'react';
import { toast } from 'sonner';
import handler from '../action';

// Today's date as YYYY-MM-DD in the visitor's local time zone.
function setMinDateToToday(input: HTMLInputElement | null) {
  if (!input) return;
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  input.min = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function SubmitButton({ pending }: { pending: boolean }) {
  return (
    <button
      type="submit"
      disabled={
        pending
      }
      className="w-full rounded-lg bg-stone-800 text-white py-4 px-6 text-lg font-medium
        transition-all duration-300 ease-in-out
        hover:bg-stone-700 hover:shadow-lg active:transform active:scale-[0.98]
        focus:outline-hidden focus:ring-2 focus:ring-stone-500 focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {pending
        ? 'Sending...'
        : 'Send Message'}
    </button>
  );
}

export function ContactForm() {
  const [pending, startTransition] = useTransition();
  const dateRef = useRef<HTMLInputElement>(null);

  // Past dates are blocked in the visitor's own time zone. This is set in the
  // browser, not when the page is built, so it is always today's date.
  useEffect(() => {
    setMinDateToToday(dateRef.current);
  }, []);

  // Submit with onSubmit, not <form action>: React clears a form after an
  // action runs, even when sending failed, which would wipe the visitor's
  // message. Here the form is cleared only after a successful send.
  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    startTransition(async () => {
      try {
        const result =
          await handler(
            formData
          );
        if (
          result?.error
        ) {
          toast.error(
            'Failed to send message. Please try again.'
          );
        } else {
          toast.success(
            'Message sent successfully!'
          );
          form.reset();
        }
      } catch (error) {
        console.error(
          'Error submitting form:',
          error
        );
        toast.error(
          'Something went wrong. Please try again.'
        );
      }
    });
  }

  return (
    <form
      id="contact-form"
      onSubmit={
        handleSubmit
      }
      className="space-y-8"
    >
      {/* Honeypot: hidden from users, visible to bots. */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="sr-only"
      />
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label
            htmlFor="name"
            className="text-sm font-medium text-gray-900"
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-hidden focus:border-stone-500 transition-colors"
          />
        </div>
        <div className="space-y-2">
          <label
            htmlFor="email"
            className="text-sm font-medium text-gray-900"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-hidden focus:border-stone-500 transition-colors"
          />
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label
            htmlFor="eventType"
            className="text-sm font-medium text-gray-900"
          >
            Event
            Type
          </label>
          <select
            id="eventType"
            name="eventType"
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-hidden focus:border-stone-500 transition-colors"
          >
            <option value="">
              Select
              event
              type
            </option>
            <option value="Wedding">
              Wedding
            </option>
            <option value="Elopement">
              Elopement
            </option>
            <option value="Corporate Event">
              Corporate
              Event
            </option>
            <option value="Baby Shower">
              Baby
              Shower
            </option>
            <option value="B'nai mitzvah">
              B&apos;nai
              mitzvah
            </option>
            <option value="Other">
              Other
            </option>
          </select>
        </div>
        <div className="space-y-2">
          <label
            htmlFor="eventDate"
            className="text-sm font-medium text-gray-900"
          >
            Event
            Date
          </label>
          <input
            type="date"
            id="eventDate"
            name="eventDate"
            ref={dateRef}
            onFocus={(e) => setMinDateToToday(e.currentTarget)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-hidden focus:border-stone-500 transition-colors"
          />
        </div>
      </div>
      <div className="space-y-2">
        <label
          htmlFor="message"
          className="text-sm font-medium text-gray-900"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={
            4
          }
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-hidden focus:border-stone-500 transition-colors resize-none"
        />
      </div>
      <SubmitButton pending={pending} />
    </form>
  );
}
