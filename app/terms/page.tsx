import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { siteConfig } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that apply when you use the Tobi Adeyemi website or buy a digital course or product.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <LegalPage eyebrow="Legal" title="Terms of Service" updated="27 December 2026">
      <section>
        <h2>1. Overview</h2>
        <p>
          These Terms of Service (&ldquo;Terms&rdquo;) apply when you use this
          website or buy a course, guide, template or other digital product from{" "}
          {siteConfig.name} (&ldquo;I&rdquo;, &ldquo;me&rdquo;, &ldquo;my&rdquo;).
          By using the site or buying a product, you agree to these Terms.
        </p>
      </section>

      <section>
        <h2>2. Digital products and courses</h2>
        <p>
          My products are educational and informational. They are delivered
          online or as downloadable files. You need a phone, laptop or tablet
          and a working internet connection to use them.
        </p>
        <p>
          Course content is released as described on the course page. I may add,
          update or improve lessons over time. I do not promise that every
          lesson will stay the same forever.
        </p>
      </section>

      <section>
        <h2>3. Orders and payments</h2>
        <p>
          Prices are shown in Nigerian Naira (₦) unless stated otherwise. Payment
          may be made through Paystack or by bank transfer arranged on WhatsApp.
          Your access starts after payment is confirmed.
        </p>
        <p>
          If you choose a payment plan, you agree to pay each part on time. I may
          pause access if a payment is missed, but I will try to work with you
          first.
        </p>
      </section>

      <section>
        <h2>4. Access and use</h2>
        <p>
          When you buy a product, you get a personal, non-transferable licence
          to use it for your own learning or business. You may not share your
          login, resell the product, upload it to a public site, or give copies
          to other people.
        </p>
        <p>
          You are responsible for keeping your login details safe. Tell me
          quickly if you think someone else has access to your account.
        </p>
      </section>

      <section>
        <h2>5. Refund policy</h2>
        <p>
          I want you to find the course useful. If you complete the first two
          modules, show your work and still believe the course is not a good fit
          for you, email me within 7 days of your purchase for a full refund.
        </p>
        <p>
          Refunds are not available after 7 days, or where you have shared or
          resold the course content. If you have a payment or access problem,
          contact me first so I can help.
        </p>
      </section>

      <section>
        <h2>6. Intellectual property</h2>
        <p>
          All course videos, workbooks, templates, text, designs and brand
          elements on this website belong to me or my licensors. They are
          protected by copyright and other laws. You may not copy, republish or
          create a competing product from them without my written permission.
        </p>
        <p>
          You may use the templates for your own business, but you may not sell
          or redistribute the templates themselves.
        </p>
      </section>

      <section>
        <h2>7. Acceptable use</h2>
        <p>You agree not to:</p>
        <ul>
          <li>Use the site or courses for anything illegal or harmful.</li>
          <li>Try to gain access to another person&apos;s account or my systems.</li>
          <li>Upload viruses or interfere with how the site works.</li>
          <li>Harass other students, my team or me.</li>
          <li>Copy, scrape or resell my content without permission.</li>
        </ul>
        <p>
          I may remove a student from a community or course if they break these
          rules. Serious cases may also be reported to the relevant authority.
        </p>
      </section>

      <section>
        <h2>8. Results disclaimer</h2>
        <p>
          I share strategies, examples and student stories to show what is
          possible. I cannot promise a specific income, number of followers or
          business result. Your results depend on your skill, effort, market,
          offer and many other factors.
        </p>
        <p>
          Nothing on this website is financial, legal or tax advice. Please speak
          to a qualified professional for advice about your own situation.
        </p>
      </section>

      <section>
        <h2>9. Third-party links and tools</h2>
        <p>
          I may link to third-party tools such as Instagram, WhatsApp, Paystack,
          Canva or Google. I do not control those tools and I am not responsible
          for their content, pricing, availability or policies.
        </p>
      </section>

      <section>
        <h2>10. Limitation of liability</h2>
        <p>
          This website and my products are provided on an &ldquo;as is&rdquo;
          basis. To the fullest extent allowed by law, I am not liable for
          indirect or consequential losses, lost profits, lost data or business
          interruption that comes from using this site or my products.
        </p>
        <p>
          Nothing in these Terms limits rights you have under the law that
          cannot legally be limited.
        </p>
      </section>

      <section>
        <h2>11. Changes to these Terms</h2>
        <p>
          I may update these Terms from time to time. The &ldquo;Last
          updated&rdquo; date at the top shows when it changed. If a change is
          important, I will try to give notice on the site or by email. Continued
          use of the site or courses after a change means you accept the new
          Terms.
        </p>
      </section>

      <section>
        <h2>12. Governing law</h2>
        <p>
          These Terms are governed by the laws of the Federal Republic of
          Nigeria. If there is a dispute, we will try to resolve it in good faith
          first. If that fails, the courts of Nigeria will have jurisdiction.
        </p>
      </section>

      <section>
        <h2>13. Contact</h2>
        <p>
          Questions about these Terms? Email{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or send
          a message through the contact page.
        </p>
      </section>
    </LegalPage>
  );
}
