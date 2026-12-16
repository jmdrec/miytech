import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Notice',
  description:
    'How MIY Group collects and uses registration and enquiry information, including Mailchimp audience storage and WhatsApp consent.',
};

export default function PrivacyPage() {
  return (
    <main className="privacy-page">
      <Link href="/register" className="privacy-back-link">
        ← Back to registration
      </Link>

      <span className="privacy-eyebrow">MIY GROUP</span>

      <h1>Privacy Notice</h1>

      <p>
        MIY Group respects your privacy. This notice explains what
        information we collect through our website, how we use it,
        and how you can contact us regarding your information.
      </p>

      <h2>1. Information We Collect</h2>

      <p>
        When you submit a website enquiry, we may collect your name,
        phone number, email address, program interest, and
        any message you provide.
      </p>

      <p>
        When you register through our student registration form,
        we collect:
      </p>

      <ul>
        <li>Full name</li>
        <li>WhatsApp mobile number, including country code</li>
        <li>Email address</li>
        <li>Privacy consent preference</li>
        <li>Optional WhatsApp communication consent preference</li>
      </ul>

      <h2>2. How We Use Your Information</h2>

      <p>We use submitted information to:</p>

      <ul>
        <li>Process and maintain student registrations.</li>
        <li>Respond to website enquiries.</li>
        <li>Share relevant learning opportunities and career updates.</li>
        <li>Provide communication where you have given the appropriate consent.</li>
        <li>Manage follow-ups related to registrations and enquiries.</li>
      </ul>

      <h2>3. WhatsApp Communication Consent</h2>

      <p>
        WhatsApp communication consent is optional. You can register
        without agreeing to receive WhatsApp greetings or updates.
      </p>

      <p>
        If you opt in, authorised MIY Group staff may manually contact
        you through WhatsApp regarding greetings, relevant updates
        and opportunities.
      </p>

      <p>
        You may withdraw your WhatsApp communication consent at any
        time by contacting us. Withdrawing this consent does not
        cancel your registration.
      </p>

      <h2>4. Data Storage and Security</h2>

      <p>
        Student registration information is stored in a
        Mailchimp audience via a secured server-side integration.
        Contacts are added with transactional status (not marketing
        subscription). Enquiry information is handled through our
        website&apos;s enquiry system.
      </p>

      <p>
        Access to stored information should be restricted to
        authorised administrators and staff who need it for
        legitimate MIY Group activities.
      </p>

      <h2>5. Data Retention and Deletion</h2>

      <p>
        Student registration records and enquiry details are
        retained until manually deleted by an authorised
        MIY Group administrator.
      </p>

      <p>
        You may contact us to request access to, correction of,
        or deletion of your submitted information, subject to
        applicable legal requirements.
      </p>

      <h2>6. Sharing of Information</h2>

      <p>
        We do not sell your personal information. Information may
        be processed by service providers that support our website
        and registration system, such as Mailchimp. We do not
        authorise them to use your information for unrelated purposes.
      </p>

      <h2>7. Your Choices</h2>

      <p>
        Providing accurate registration information is necessary
        to complete registration. WhatsApp communication consent
        is optional. You can contact us if you wish to update your
        information, withdraw communication consent or request
        deletion.
      </p>

      <h2>8. Contact Us</h2>

      <p>
        For privacy-related questions or requests, contact:
      </p>

      <p>
        <strong>MIY Group</strong>
        <br />
        Email:{' '}
        <a href="mailto:info@miytech.in">info@miytech.in</a>
        <br />
        Address: Munna Ventures, Nabinagar, Nandyal,
        Andhra Pradesh – 518501.
      </p>

      <p className="privacy-note">
        This notice should be reviewed against MIY Group&apos;s actual
        data handling practices and applicable privacy requirements
        before public launch.
      </p>
    </main>
  );
}
