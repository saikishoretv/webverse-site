import type { Metadata } from 'next'
import LegalLayout from '@/components/LegalLayout'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Webverse collects, uses, and protects your data.',
}

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" updated="December 13, 2026">
      <p>
        This Privacy Policy describes how Webverse (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) collects, uses, and protects information when you use our products — including <strong>Chatbox</strong>, our AI-powered WhatsApp business inbox, and any other services we offer under the Webverse brand.
      </p>
      <p>
        By using our services, you agree to the collection and use of information as described in this policy. If you are using Chatbox on behalf of a business, this policy applies both to you as the account holder and to end-customers whose data passes through the platform.
      </p>

      <hr />

      <h2>1. Information We Collect</h2>

      <h3>1.1 Account Information</h3>
      <p>When you create a Webverse account, we collect:</p>
      <ul>
        <li>Name and email address</li>
        <li>Organisation name</li>
        <li>Password (stored as a one-way hash — never in plain text)</li>
      </ul>

      <h3>1.2 WhatsApp Integration Data</h3>
      <p>When you connect a WhatsApp Business account to Chatbox, we receive and store:</p>
      <ul>
        <li>Your WhatsApp Business phone number and display name</li>
        <li>Inbound and outbound message content</li>
        <li>Customer phone numbers and any profile information shared by Meta</li>
        <li>Media files (images, documents, audio) sent or received through WhatsApp</li>
      </ul>
      <p>
        We access your WhatsApp account via the official Meta Cloud API. We do not access WhatsApp personal accounts. Message content is stored to power your inbox, conversation history, and AI features. We do not use your customers&apos; WhatsApp messages to train AI models.
      </p>

      <h3>1.3 Order and Customer Data</h3>
      <p>If you use Chatbox&apos;s order management features, we store:</p>
      <ul>
        <li>Customer names, phone numbers, addresses, and email addresses</li>
        <li>Order details including items, amounts, and status</li>
        <li>Payment references (we do not store full card numbers or CVVs)</li>
      </ul>

      <h3>1.4 Usage Data</h3>
      <p>We collect limited operational data to keep the service running, including:</p>
      <ul>
        <li>Log data (IP address, browser type, pages accessed, timestamps)</li>
        <li>Feature usage patterns to improve the product</li>
        <li>Error reports when something goes wrong</li>
      </ul>

      <h3>1.5 Integration Credentials</h3>
      <p>
        If you connect third-party services (such as Zoho, Razorpay, Stripe, or Sarvam), we store the credentials you provide (API keys, OAuth tokens) encrypted in our database. These are used solely to execute actions you configure and are never shared with third parties.
      </p>

      <hr />

      <h2>2. How We Use Your Information</h2>
      <p>We use collected information to:</p>
      <ul>
        <li>Deliver and operate the Chatbox inbox and AI agent features</li>
        <li>Execute workflows, automations, and notifications you configure</li>
        <li>Send transactional emails (account verification, password resets)</li>
        <li>Diagnose bugs and improve product reliability</li>
        <li>Respond to support requests</li>
        <li>Comply with legal obligations</li>
      </ul>
      <p>
        We do <strong>not</strong> sell your data or your customers&apos; data. We do not use message content for advertising. We do not share data with third parties except as described in Section 4.
      </p>

      <hr />

      <h2>3. AI Processing</h2>
      <p>
        Chatbox uses AI models to generate automated responses, classify conversations, and assist agents. When AI features are active, conversation content may be sent to our AI providers (currently Anthropic and/or Google) to generate a response. This processing happens in real time and is subject to those providers&apos; data processing terms.
      </p>
      <p>
        We configure our AI providers to <strong>not use your data to train their models</strong>. No conversation content is stored by AI providers beyond the duration required to generate a response.
      </p>

      <hr />

      <h2>4. Data Sharing</h2>
      <p>We share data only in the following circumstances:</p>
      <ul>
        <li><strong>Service providers:</strong> Infrastructure providers (Supabase for database and file storage, Vercel for hosting) process data on our behalf under strict data processing agreements.</li>
        <li><strong>Integrations you enable:</strong> When you configure a third-party integration (e.g. Zoho Tables, Razorpay), data is sent to that service only as directed by your configuration.</li>
        <li><strong>Meta (WhatsApp):</strong> Messages sent through Chatbox are delivered via the Meta Cloud API and are subject to Meta&apos;s platform policies.</li>
        <li><strong>Legal requirements:</strong> We may disclose information if required by law, court order, or to protect the rights and safety of our users.</li>
      </ul>

      <hr />

      <h2>5. Data Storage and Security</h2>
      <p>
        Your data is stored on Supabase-managed PostgreSQL databases hosted on AWS. Media files are stored in Supabase Storage. All data is encrypted at rest and in transit using TLS 1.2 or higher.
      </p>
      <p>
        Access to production data is restricted to authorised personnel. We perform regular security reviews and follow responsible disclosure practices.
      </p>
      <p>
        While we take security seriously, no system is completely immune to breaches. In the event of a data breach affecting your account, we will notify you as required by applicable law.
      </p>

      <hr />

      <h2>6. Data Retention</h2>
      <p>
        We retain your account data and conversation history for as long as your account is active. If you close your account, we delete your data within 30 days except where retention is required by law.
      </p>
      <p>
        End-customer data (phone numbers, messages, order records) is retained as long as your Chatbox account is active. You can delete individual contacts and conversations at any time from within the platform.
      </p>

      <hr />

      <h2>7. Your Rights</h2>
      <p>Depending on your location, you may have the right to:</p>
      <ul>
        <li>Access the personal data we hold about you</li>
        <li>Request correction of inaccurate data</li>
        <li>Request deletion of your data</li>
        <li>Object to or restrict certain processing</li>
        <li>Receive a copy of your data in a portable format</li>
      </ul>
      <p>
        To exercise any of these rights, email us at <a href="mailto:privacy@webverse.work">privacy@webverse.work</a>. We will respond within 30 days. For Meta/Facebook data deletion requests, see our <a href="/data-deletion">Data Deletion page</a>.
      </p>

      <hr />

      <h2>8. Cookies</h2>
      <p>
        We use minimal, essential cookies only — specifically a session cookie to keep you logged in. We do not use advertising cookies or third-party tracking pixels. No cookie consent banner is shown because we do not set non-essential cookies.
      </p>

      <hr />

      <h2>9. Children&apos;s Privacy</h2>
      <p>
        Our services are not directed to children under 13. We do not knowingly collect personal information from children. If you believe a child has provided us with personal data, contact us at <a href="mailto:privacy@webverse.work">privacy@webverse.work</a> and we will delete it promptly.
      </p>

      <hr />

      <h2>10. Changes to This Policy</h2>
      <p>
        We may update this policy from time to time. When we make material changes, we will update the &quot;Last updated&quot; date at the top of this page and notify active users by email. Continued use of our services after changes are posted constitutes acceptance of the revised policy.
      </p>

      <hr />

      <h2>11. Contact</h2>
      <p>
        For privacy-related questions or requests, contact us at:<br />
        <a href="mailto:privacy@webverse.work">privacy@webverse.work</a><br />
        Webverse, India.
      </p>
    </LegalLayout>
  )
}
