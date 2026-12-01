import { FormEvent, useState } from 'react';
import { Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    const payload = {
      name,
      sender: name,
      email,
      message,
      deviceData: {
        ua: navigator.userAgent,
        res: `${window.screen.width}x${window.screen.height}`,
        lang: navigator.language,
      },
    };

    let success = false;
    const endpoints = ['/api/contact', 'https://api.imono.bro.bd/api/contact'];

    for (const endpoint of endpoints) {
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (response.ok) {
          success = true;
          break;
        }
      } catch {
        // Continue to fallback relay endpoint
      }
    }

    if (success) {
      setStatus({ type: 'success', text: 'Transmission successful.' });
      setName('');
      setEmail('');
      setMessage('');
    } else {
      setStatus({
        type: 'error',
        text: 'Transmission failure. Please use direct email.',
      });
    }

    setSubmitting(false);
  };

  return (
    <section id="contact" className="mt-20">
      <h2
        className="mb-6 border-b pb-3 text-[1.38rem] font-semibold tracking-[-0.025em]"
        style={{ borderColor: 'var(--border)', color: 'var(--text-main)' }}
      >
        Correspondence
      </h2>

      <p className="mb-4 text-[0.94rem]" style={{ color: 'var(--text-muted)' }}>
        For academic inquiries, research collaborations, or laboratory placements, please transmit your
        message below or contact me directly via{' '}
        <a href={`mailto:${PROFILE.email}`} className="hover:underline" style={{ color: 'var(--accent)' }}>
          email
        </a>
        .
      </p>

      <div className="mac-surface rounded-xl p-5 sm:p-7">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="mb-4">
              <label
                htmlFor="sender-name"
                className="mb-1.5 block text-[0.85rem] font-medium"
                style={{ color: 'var(--text-main)' }}
              >
                Investigator Name
              </label>
              <input
                id="sender-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Dr. Jane Doe"
                className="mac-input"
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="sender-email"
                className="mb-1.5 block text-[0.85rem] font-medium"
                style={{ color: 'var(--text-main)' }}
              >
                Contact Email
              </label>
              <input
                id="sender-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="j.doe@university.edu"
                className="mac-input"
              />
            </div>
          </div>

          <div className="mb-4">
            <label
              htmlFor="message"
              className="mb-1.5 block text-[0.85rem] font-medium"
              style={{ color: 'var(--text-main)' }}
            >
              Inquiry Details
            </label>
            <textarea
              id="message"
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Please detail the nature of your correspondence..."
              className="mac-input min-h-[120px] resize-y"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary px-5 py-2.5 text-[0.88rem] font-semibold disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{submitting ? 'Transmitting...' : 'Transmit Message'}</span>
          </button>

          {status && (
            <div role="status" aria-live="polite" className="mt-3.5 text-[0.86rem] font-medium">
              {status.type === 'success' ? (
                <span style={{ color: 'var(--green)' }}>{status.text}</span>
              ) : (
                <span
                  className="inline-block rounded-lg px-3 py-2"
                  style={{
                    color: 'var(--red)',
                    backgroundColor: 'var(--red-tint)',
                    border: '1px solid var(--red-border)',
                  }}
                >
                  {status.text}
                </span>
              )}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
