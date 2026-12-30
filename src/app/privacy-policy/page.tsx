import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return (
    <main className="static-page privacy-policy-page terms-page">
      <header className="terms-hero"><h1>Privacy Policy</h1></header>
      <div className="terms-content privacy-policy-content">
          <p>
            This Privacy Policy explains how we collect, use, manage and safeguard information when you access our website or use our hospitality services.
          </p>

          <section>
            <h2>Collection of Personal Information</h2>
            <p>We may collect personal information such as your name, contact number, email address, company details, reservation information and event requirements when you make a booking, submit an enquiry or request a quotation through our website.</p>
          </section>

          <section>
            <h2>Use of Personal Information</h2>
            <p>The information collected is used to manage reservations, respond to enquiries, process transactions, provide hospitality services and improve the overall guest experience. We may also use your information to communicate relevant offers, promotions and service updates with your consent.</p>
          </section>

          <section>
            <h2>Disclosure of Personal Information</h2>
            <p>The Golden Gate Hotel does not sell personal information to third parties. However, information may be shared with authorised service providers, booking partners, payment processors or regulatory authorities where necessary to fulfil service requirements or comply with applicable laws.</p>
          </section>

          <section>
            <h2>Cookies and Website Analytics</h2>
            <p>Our website may use cookies and analytics technologies to understand visitor behaviour, improve website functionality and enhance the browsing experience. Users may manage or disable cookies through their browser settings.</p>
          </section>

          <section>
            <h2>Data Security and Retention</h2>
            <p>We take reasonable measures to safeguard personal information against unauthorised access, misuse, loss or disclosure. Information is retained only for as long as necessary to fulfil its intended purpose or comply with applicable legal obligations.</p>
          </section>

          <section>
            <h2>Third-Party Websites</h2>
            <p>Our website may contain links to external websites for the convenience of visitors. The Golden Gate Hotel is not responsible for the content, security or privacy practices of these third-party websites.</p>
          </section>

          <section>
            <h2>Your Privacy Rights</h2>
            <p>Subject to applicable laws, you may request access to, correction or deletion of your personal information, withdraw your consent or raise concerns regarding the handling of your data by contacting us directly.</p>
          </section>

          <section>
            <h2>Changes to the Privacy Policy</h2>
            <p>The Golden Gate Hotel may revise this Privacy Policy periodically to reflect changes in business practices, services or applicable laws. Any updates will be published on this page.</p>
          </section>

          <section>
            <h2>Contact Us</h2>
            <p>For any questions, concerns or requests regarding this Privacy Policy, please contact The Golden Gate Hotel through the contact details provided on our website.</p>
          </section>

          <div className="terms-contact-callout">
            <div>
              <h2>Have Questions?</h2>
              <p>If you have any questions regarding our Privacy Policy, please feel free to reach out to our team.</p>
            </div>
            <Link href="/contact" className="terms-contact-button">Contact us <span aria-hidden="true">→</span></Link>
          </div>
      </div>
    </main>
  );
}
