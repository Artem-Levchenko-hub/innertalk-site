'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { contact } from '@/lib/copy';
import { EASE_OUT_EXPO } from '@/lib/motion';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    setError('');
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error(d.error || `HTTP ${res.status}`);
      }
      setStatus('sent');
      (e.target as HTMLFormElement).reset();
    } catch (err: any) {
      setStatus('error');
      setError(err.message || contact.form.error);
    }
  }

  return (
    <AnimatePresence mode="wait">
      {status === 'sent' ? (
        <motion.div
          key="sent"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
          className="py-8"
        >
          <p className="type-display-l">{contact.form.success}</p>
          <button
            onClick={() => setStatus('idle')}
            className="mt-8 type-eyebrow inline-flex items-center gap-2"
            style={{ color: 'var(--fg-muted)' }}
          >
            ← ОТПРАВИТЬ ЕЩЁ
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={onSubmit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="flex flex-col gap-10"
        >
          <Field id="name" label={contact.form.name} type="text" required maxLength={100} />
          <Field id="email" label={contact.form.email} type="email" required maxLength={200} />
          <Field id="message" label={contact.form.message} as="textarea" required maxLength={5000} />

          {error && (
            <p
              className="type-body"
              style={{ color: 'var(--accent)' }}
            >
              {error}
            </p>
          )}

          <div className="flex flex-col md:flex-row md:items-center gap-6 mt-2">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed self-start"
            >
              {status === 'sending' ? 'Отправка…' : contact.form.submit}
              <span aria-hidden>→</span>
            </button>
            <span
              className="type-micro"
              style={{ color: 'var(--fg-subtle)' }}
            >
              НАЖИМАЯ «ОТПРАВИТЬ», ВЫ СОГЛАШАЕТЕСЬ НА ОБРАБОТКУ ДАННЫХ.
            </span>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

function Field({
  id,
  label,
  type = 'text',
  required,
  maxLength,
  as = 'input',
}: {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
  maxLength?: number;
  as?: 'input' | 'textarea';
}) {
  const Tag = as;
  return (
    <div className="flex flex-col gap-3">
      <label
        htmlFor={id}
        className="type-micro"
        style={{ color: 'var(--fg-subtle)' }}
      >
        {label.toUpperCase()}
      </label>
      {Tag === 'textarea' ? (
        <textarea
          id={id}
          name={id}
          required={required}
          maxLength={maxLength}
          rows={4}
          className="field-line resize-none"
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          required={required}
          maxLength={maxLength}
          className="field-line"
        />
      )}
    </div>
  );
}
