import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { siteConfig } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Tobi Adeyemi collects, uses and protects your personal information when you use this website or buy a digital product.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <LegalPage eyebrow="Legal" title="Privacy Policy" updated="27 December 2026">
      <section>
        <h2>1. Overview</h2>
        <p>
          This Privacy Policy explains how {siteConfig.name} (&ldquo;I&rdquo;,
          &ldquo;me&rdquo;, &ldquo;my&rdquo;) collects, uses and protects your
          personal information when you visit this website, join a list, send a
          message or buy a digital product. I operate from Lagos, Nigeria.
        </p>
        <p>
          By using this website, you agree to this policy. If you do not agree,
          please do not use the site or send personal information.
        </p>
      </section>

      <section>
        <h2>2. Information I collect</h2>
        <p>I may collect the following information:</p>
        <ul>
          <li>
            <strong>Contact details</strong> you give me, such as your name,
            email address, phone number and social media handle.
          </li>
          <li>
            <strong>Messages</strong> you send through the contact form, email
            or WhatsApp.
          </li>
          <li>
            <strong>Order details</strong> when you buy a course or digital
            product, such as the product you bought, the amount paid, your email
            address and your payment status.
          </li>
          <li>
            <strong>Basic technical data</strong> such as browser type, device
            type, approximate location and pages visited, if analytics is
            enabled.
          </li>
        </ul>
        <p>
          Payment information is handled by Paystack or another payment
          provider. I do not store your full card details on this website.
        </p>
      </section>

      <section>
        <h2>3. How I use your information</h2>
        <ul>
          <li>To send the free resources you request.</li>
          <li>To answer your questions and provide course support.</li>
          <li>To process orders and give you access to what you bought.</li>
          <li>
            To send useful emails about courses, resources and updates, if you
            choose to receive them.
          </li>
          <li>To improve this website, my content and my products.</li>
          <li>To meet legal, accounting and security obligations.</li>
        </ul>
      </section>

      <section>
        <h2>4. Lawful basis</h2>
        <p>
          I process your information only when I have a valid reason to do so.
          This includes your consent (for example, when you join a list), the
          need to perform a contract (for example, when you buy a course), my
          legitimate interest in running and improving my business, and
          compliance with the law.
        </p>
      </section>

      <section>
        <h2>5. Cookies and analytics</h2>
        <p>
          This website may use essential cookies or similar storage to work
          correctly. If I add analytics or advertising tools, this page will be
          updated and, where required, I will ask for your consent.
        </p>
      </section>

      <section>
        <h2>6. Sharing your information</h2>
        <p>
          I do not sell your personal information. I may share it with trusted
          service providers who help me run the business, such as payment
          processors, email tools, website hosting, analytics and customer
          support tools. These providers only get the information they need to
          perform their service.
        </p>
        <p>
          I may also share information if the law requires it, or to protect my
          rights, my customers or the public.
        </p>
      </section>

      <section>
        <h2>7. Data retention</h2>
        <p>
          I keep your information only as long as needed for the purpose it was
          collected, to provide course access, to keep business records or to
          meet legal requirements. When it is no longer needed, I will delete it
          or remove anything that identifies you.
        </p>
      </section>

      <section>
        <h2>8. Your rights</h2>
        <p>Depending on where you live, you may have the right to:</p>
        <ul>
          <li>Ask for a copy of the personal information I hold about you.</li>
          <li>Ask me to correct information that is wrong or incomplete.</li>
          <li>Ask me to delete your information.</li>
          <li>Object to or limit some uses of your information.</li>
          <li>Withdraw consent for marketing emails at any time.</li>
          <li>Lodge a complaint with the relevant data protection authority.</li>
        </ul>
        <p>
          To use any of these rights, email{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>. I may
          need to confirm your identity before I act on your request.
        </p>
      </section>

      <section>
        <h2>9. Security</h2>
        <p>
          I take reasonable steps to protect your information from loss, misuse
          and unauthorised access. No online service is perfectly secure, so I
          cannot promise that information will never be exposed. Please use a
          strong password and do not share your account access.
        </p>
      </section>

      <section>
        <h2>10. Children&apos;s privacy</h2>
        <p>
          This website and my courses are not directed at children under 18. I
          do not knowingly collect personal information from children. If you
          believe a child has sent me information, contact me and I will delete
          it.
        </p>
      </section>

      <section>
        <h2>11. Third-party links</h2>
        <p>
          This website may link to other sites, such as Instagram, YouTube,
          WhatsApp and Paystack. I do not control those sites, and their own
          privacy policies apply when you use them.
        </p>
      </section>

      <section>
        <h2>12. Changes to this policy</h2>
        <p>
          I may update this Privacy Policy from time to time. The &ldquo;Last
          updated&rdquo; date at the top shows when it changed. Please check
          this page now and then.
        </p>
      </section>

      <section>
        <h2>13. Contact</h2>
        <p>
          Questions about this policy or your information? Email{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or send
          a message through the contact page.
        </p>
      </section>
    </LegalPage>
  );
}
