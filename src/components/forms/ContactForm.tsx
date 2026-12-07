'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

interface ContactFormProps {
  source?: string;
}

export function ContactForm({ source = 'contact' }: ContactFormProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      subject: formData.get('subject') as string,
      message: formData.get('message') as string,
      consent: formData.get('consent') === 'on',
      source,
    };

    const newErrors: Record<string, string> = {};
    if (!data.name.trim()) newErrors.name = 'Please enter your name.';
    if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) newErrors.email = 'Please enter a valid email address.';
    if (!data.subject.trim()) newErrors.subject = 'Please enter a subject.';
    if (!data.message.trim()) newErrors.message = 'Please enter a message.';
    if (!data.consent) newErrors.consent = 'Please provide your consent.';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setStatus('loading');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed to send');
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="bg-white dark:bg-bg-secondary p-8 rounded-2xl border border-border-subtle text-center">
        <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto mb-4" />
        <h3 className="text-xl font-bold mb-2">Message Sent</h3>
        <p className="text-text-secondary">Thank you for your message. We will get back to you soon.</p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-6 text-brand-blue font-bold text-sm hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-bg-secondary p-8 rounded-2xl border border-border-subtle space-y-6" noValidate>
      <Field label="Full Name" name="name" type="text" error={errors.name} required />
      <Field label="Email" name="email" type="email" error={errors.email} required />
      <Field label="Subject" name="subject" type="text" error={errors.subject} required />
      <div>
        <label htmlFor="message" className="block text-sm font-bold mb-2">Your Message</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full px-4 py-3 rounded-xl border border-border-subtle bg-bg-alt focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue text-sm transition-colors resize-y"
        />
        {errors.message && <p className="text-red-600 text-xs mt-1" role="alert">{errors.message}</p>}
      </div>

      <label className="flex items-start gap-3 cursor-pointer">
        <input type="checkbox" name="consent" className="mt-1 w-4 h-4 rounded border-border-subtle text-brand-blue focus:ring-brand-blue" />
        <span className="text-xs text-text-secondary leading-relaxed">
          I consent to have this website store my submitted information so they can respond to my inquiry.
        </span>
      </label>
      {errors.consent && <p className="text-red-600 text-xs -mt-4" role="alert">{errors.consent}</p>}

      {status === 'error' && (
        <div className="flex items-center gap-2 text-red-600 dark:text-red-400 text-sm bg-red-50 dark:bg-red-950/30 p-3 rounded-xl" role="alert">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          Something went wrong. Please try again.
        </div>
      )}

      <Button type="submit" disabled={status === 'loading'} className="w-full">
        {status === 'loading' ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Sending...
          </>
        ) : (
          'Submit Message'
        )}
      </Button>
    </form>
  );
}

function Field({ label, name, type, error, required }: { label: string; name: string; type: string; error?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-bold mb-2">{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full px-4 py-3 rounded-xl border border-border-subtle bg-bg-alt focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue text-sm transition-colors"
      />
      {error && <p className="text-red-600 text-xs mt-1" role="alert">{error}</p>}
    </div>
  );
}
