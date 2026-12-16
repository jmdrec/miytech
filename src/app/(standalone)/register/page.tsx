'use client';

import { useState, type FormEvent } from 'react';
import {
  Globe,
  Instagram,
  Youtube,
  Linkedin,
  MessageCircle,
} from 'lucide-react';

const links = [
  {
    label: 'MIYTECH Website',
    url: 'https://www.miytech.in',
    icon: Globe,
    color: '#08b8ef',
  },
  {
    label: 'MIYRECRUITS Website',
    url: 'https://www.miyrecruits.com',
    icon: Globe,
    color: '#9bdc45',
  },
  {
    label: 'WhatsApp Community',
    url: 'https://chat.whatsapp.com/GgnEJfqkA3a77jEz8cOQZV',
    icon: MessageCircle,
    color: '#25D366',
  },
  {
    label: 'Instagram',
    url: 'https://www.instagram.com/miytech_nandyal/',
    icon: Instagram,
    color: '#E4405F',
  },
  {
    label: 'YouTube',
    url: 'https://youtube.com/@miytechndl',
    icon: Youtube,
    color: '#FF0033',
  },
  {
    label: 'MIYTECH LinkedIn',
    url: 'https://linkedin.com/company/miytech',
    icon: Linkedin,
    color: '#0A66C2',
  },
  {
    label: 'MIYRECRUITS LinkedIn',
    url: 'https://www.linkedin.com/company/miyrecruits-it-non-it-consultancy',
    icon: Linkedin,
    color: '#0A66C2',
  },
];

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [email, setEmail] = useState('');
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [whatsappConsent, setWhatsappConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isRegistered, setIsRegistered] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          whatsappNumber: `+91${whatsappNumber}`,
          email,
          privacyConsent,
          whatsappConsent,
          website: '',
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.error || 'Registration failed. Please try again.');
        return;
      }

      setIsRegistered(true);
    } catch {
      setError(
        'Unable to connect. Please check your internet and try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  if (isRegistered) {
    return (
      <main className="registration-page">
        <section className="registration-card registration-success">
          <div className="registration-success-icon">✓</div>

          <span className="registration-eyebrow">MIY GROUP</span>

          <h1>
            Registration <span>Successful!</span>
          </h1>

          <p>
            Thank you for connecting with MIY Group.
            Your registration has been received successfully.
          </p>

          <p className="registration-link-heading">
            Stay connected with us
          </p>

          <div className="registration-links">
            {links.map((link) => {
              const Icon = link.icon;

              return (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                >
                  <Icon
                    size={20}
                    color={link.color}
                    strokeWidth={2}
                    aria-hidden="true"
                  />

                  <span className="registration-link-label">
                    {link.label}
                  </span>

                  <span className="registration-link-arrow">↗</span>
                </a>
              );
            })}
          </div>

          <p className="registration-contact">
            Need help? Contact us at info@miytech.in
          </p>
        </section>
      </main>
    );
  }

  return (
    <main className="registration-page">
      <section className="registration-card">
        <div className="registration-brand">
          <span>MIY</span> GROUP
        </div>

        <span className="registration-eyebrow">
          STUDENT REGISTRATION
        </span>

        <h1>
          Let&apos;s Get <span>Connected!</span>
        </h1>

        <p className="registration-description">
          Join the MIY Group community and stay updated
          with learning opportunities and career updates.
        </p>

        <form onSubmit={handleSubmit} className="registration-form">
          <label htmlFor="student-name">Full Name</label>

          <input
            id="student-name"
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            minLength={2}
            maxLength={100}
            autoComplete="name"
            required
          />

          <label htmlFor="student-whatsapp">WhatsApp Number</label>

          <div className="registration-phone">
            <span>🇮🇳 +91</span>

            <input
              id="student-whatsapp"
              type="tel"
              placeholder="Enter 10-digit mobile number"
              value={whatsappNumber}
              onChange={(e) =>
                setWhatsappNumber(
                  e.target.value.replace(/\D/g, '').slice(0, 10)
                )
              }
              autoComplete="tel-national"
              inputMode="numeric"
              maxLength={10}
              required
            />
          </div>

          <label htmlFor="student-email">Email Address</label>

          <input
            id="student-email"
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            maxLength={254}
            autoComplete="email"
            required
          />

          <div className="registration-consents">
            <label className="registration-checkbox">
              <input
                type="checkbox"
                checked={privacyConsent}
                onChange={(e) =>
                  setPrivacyConsent(e.target.checked)
                }
                required
              />

              <span>
                I agree to the{' '}
                <a href="/privacy" target="_blank">
                  Privacy Policy
                </a>{' '}
                and consent to the processing of my registration details.
              </span>
            </label>

            <label className="registration-checkbox">
              <input
                type="checkbox"
                checked={whatsappConsent}
                onChange={(e) =>
                  setWhatsappConsent(e.target.checked)
                }
              />

              <span>
                I agree to receive WhatsApp greetings and updates
                from MIY Group. This is optional.
              </span>
            </label>
          </div>

          <p className="registration-privacy-note">
            Your information will be used for registration and relevant
            communication according to our Privacy Policy.
          </p>

          <div className="registration-honeypot" aria-hidden="true">
            <label htmlFor="website">Website</label>

            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value=""
              readOnly
            />
          </div>

          {error && (
            <p className="registration-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="registration-submit"
            disabled={loading || !privacyConsent}
          >
            {loading ? 'Submitting Registration...' : 'REGISTER NOW →'}
          </button>
        </form>

        <p className="registration-footer">
          Powered by MIYTECH | MIYRECRUITS
        </p>
      </section>
    </main>
  );
}
