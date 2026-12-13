import type { Metadata } from 'next'
import LegalLayout from '@/components/LegalLayout'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms governing your use of Webverse products.',
}

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Service" updated="December 13, 2026">
      <p>
        These Terms of Service (&quot;Terms&quot;) govern your access to and use of products and services provided by Webverse (&quot;Webverse&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), including <strong>Chatbox</strong> and any other products offered under the Webverse brand.
      </p>
      <p>
        By creating an account or using any Webverse product, you agree to these Terms. If you are using our services on behalf of a business or organisation, you represent that you have authority to bind that entity to these Terms.
      </p>

      <hr />

      <h2>1. Eligibility</h2>
      <p>
        You must be at least 18 years old and capable of forming a legally binding contract to use our services. Our services are intended for businesses and professionals — not for personal, family, or household use.
      </p>

      <hr />

      <h2>2. Accounts</h2>
      <p>
        You are responsible for maintaining the security of your account credentials. You must not share your login details with others or allow unauthorised access to your account. You are liable for all activity that occurs under your account.
      </p>
      <p>
        You must provide accurate information when creating your account and keep it up to date. We reserve the right to suspend or terminate accounts with false or misleading information.
      </p>

      <hr />

      <h2>3. Acceptable Use</h2>
      <p>You agree to use Webverse services only for lawful purposes. You must not:</p>
      <ul>
        <li>Send spam, unsolicited bulk messages, or messages that violate WhatsApp Business Policy or Meta&apos;s platform terms</li>
        <li>Use our services to harass, threaten, or deceive end-customers</li>
        <li>Transmit malware, phishing content, or any malicious code</li>
        <li>Attempt to gain unauthorised access to our systems or other users&apos; accounts</li>
        <li>Use our services to process, store, or transmit payment card data in violation of PCI-DSS standards</li>
        <li>Reverse-engineer, decompile, or attempt to extract source code from our products</li>
        <li>Resell or sublicense our services without written permission</li>
        <li>Use our services in any way that violates applicable law or regulation</li>
      </ul>

      <h3>WhatsApp-Specific Requirements</h3>
      <p>
        Chatbox operates via the Meta WhatsApp Business API. You are responsible for complying with Meta&apos;s WhatsApp Business Policy, the WhatsApp Commerce Policy, and all applicable messaging regulations in your jurisdiction (including opt-in requirements and do-not-contact regulations). Violations of Meta&apos;s policies that result in restriction or termination of your WhatsApp Business Account are your responsibility.
      </p>

      <hr />

      <h2>4. Beta Services</h2>
      <p>
        Chatbox is currently in Beta. Beta services are provided as-is and may have reduced reliability, missing features, or breaking changes. We may modify, limit, or discontinue Beta features at any time without notice. Beta access does not constitute a commitment to a generally available product.
      </p>
      <p>
        We value your feedback during the Beta period. By submitting feedback, you grant us a perpetual, royalty-free licence to use it to improve our products.
      </p>

      <hr />

      <h2>5. AI Features</h2>
      <p>
        Chatbox includes AI-powered features that generate automated responses and perform actions on your behalf. You acknowledge that:
      </p>
      <ul>
        <li>AI-generated responses may contain errors, inaccuracies, or inappropriate content</li>
        <li>You are responsible for reviewing, configuring, and monitoring AI behaviour in your account</li>
        <li>You are liable for all messages sent from your WhatsApp Business account, whether sent manually or by an AI agent</li>
        <li>We do not guarantee that AI responses will be accurate, complete, or suitable for any particular purpose</li>
      </ul>

      <hr />

      <h2>6. Data and Privacy</h2>
      <p>
        Your use of our services is governed by our <a href="/privacy">Privacy Policy</a>, which is incorporated into these Terms by reference. By using our services, you consent to the data practices described in that policy.
      </p>
      <p>
        You retain ownership of all data you upload or generate through our services (&quot;Your Data&quot;). You grant us a limited licence to process, store, and transmit Your Data solely to provide the services you have requested.
      </p>
      <p>
        You represent and warrant that you have all necessary rights, consents, and permissions to provide Your Data to us, including any personal data belonging to your end-customers.
      </p>

      <hr />

      <h2>7. Third-Party Integrations</h2>
      <p>
        Chatbox can connect to third-party services including Meta (WhatsApp), Razorpay, Stripe, Zoho, Sarvam, and others. Your use of these integrations is subject to the respective third-party terms of service. We are not responsible for the availability, accuracy, or actions of third-party services.
      </p>
      <p>
        Connecting a third-party service to Chatbox does not transfer responsibility for that service&apos;s compliance obligations to us.
      </p>

      <hr />

      <h2>8. Payments and Billing</h2>
      <p>
        Chatbox is currently free during the Beta period. When paid plans are introduced, the following will apply:
      </p>
      <ul>
        <li>Fees are charged in advance on a monthly or annual basis</li>
        <li>All fees are non-refundable unless required by law or stated otherwise</li>
        <li>We will provide at least 30 days&apos; notice before introducing or changing pricing</li>
        <li>Failure to pay may result in service suspension</li>
      </ul>

      <hr />

      <h2>9. Intellectual Property</h2>
      <p>
        All rights, title, and interest in Webverse products — including software, design, trademarks, and documentation — remain with Webverse. These Terms do not grant you any rights to our intellectual property beyond what is necessary to use the services.
      </p>
      <p>
        &quot;Webverse&quot;, &quot;Chatbox&quot;, and &quot;EdUser&quot; are trademarks of Webverse. You may not use our trademarks without prior written permission.
      </p>

      <hr />

      <h2>10. Availability and Uptime</h2>
      <p>
        We aim to maintain high availability but do not guarantee uninterrupted service. We may perform scheduled maintenance with advance notice where possible. We are not liable for downtime caused by third-party infrastructure (including Vercel, Supabase, or Meta) or events outside our reasonable control.
      </p>

      <hr />

      <h2>11. Limitation of Liability</h2>
      <p>
        To the maximum extent permitted by applicable law, Webverse and its affiliates, directors, employees, and agents shall not be liable for:
      </p>
      <ul>
        <li>Indirect, incidental, special, consequential, or punitive damages</li>
        <li>Loss of profits, revenue, customers, data, or business opportunities</li>
        <li>Damages arising from your reliance on AI-generated content</li>
        <li>Losses arising from third-party service failures or WhatsApp account restrictions</li>
      </ul>
      <p>
        Our total liability for any claim arising under these Terms shall not exceed the amount you paid us in the three months preceding the event giving rise to the claim, or INR 1,000 — whichever is greater.
      </p>

      <hr />

      <h2>12. Indemnification</h2>
      <p>
        You agree to indemnify and hold Webverse harmless from any claims, losses, damages, or costs (including legal fees) arising from: (a) your use of our services; (b) Your Data; (c) your violation of these Terms; or (d) your violation of any third-party rights, including Meta&apos;s platform policies.
      </p>

      <hr />

      <h2>13. Termination</h2>
      <p>
        You may close your account at any time by contacting us at <a href="mailto:hello@webverse.work">hello@webverse.work</a>. We will delete your data within 30 days of account closure.
      </p>
      <p>
        We may suspend or terminate your account immediately, without notice, if you: materially breach these Terms; engage in fraudulent or abusive activity; or act in a way that creates legal or reputational risk for Webverse. Upon termination, your right to access the services ceases immediately.
      </p>

      <hr />

      <h2>14. Governing Law and Disputes</h2>
      <p>
        These Terms are governed by the laws of India. Any disputes arising from these Terms or your use of our services shall be subject to the exclusive jurisdiction of the courts located in Chennai, Tamil Nadu, India.
      </p>
      <p>
        Before initiating any formal proceedings, we encourage you to contact us at <a href="mailto:hello@webverse.work">hello@webverse.work</a> to attempt an informal resolution.
      </p>

      <hr />

      <h2>15. Changes to These Terms</h2>
      <p>
        We may update these Terms from time to time. When we make material changes, we will update the &quot;Last updated&quot; date and notify active users by email at least 14 days before the changes take effect. Your continued use of our services after the effective date constitutes acceptance of the revised Terms.
      </p>

      <hr />

      <h2>16. Contact</h2>
      <p>
        For questions about these Terms, contact us at:<br />
        <a href="mailto:hello@webverse.work">hello@webverse.work</a><br />
        Webverse, India.
      </p>
    </LegalLayout>
  )
}
