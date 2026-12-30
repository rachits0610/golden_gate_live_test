import { ArrowUpRight, Clock3, MapPin, Phone } from "lucide-react";
import "./ContactCtaSection.css";

export function ContactCtaSection() {
  return (
    <section className="section-eight" aria-labelledby="contact-cta-title">
      <div className="section-eight-inner home-content-container">
        <div className="contact-cta-copy">
        <h2 id="contact-cta-title" className="section-eight-title">Ready when <em>you are.</em></h2>
          <p className="section-eight-description">Call for the fastest response, or share your dates on WhatsApp and we’ll confirm availability directly.</p>
          <div className="contact-cta-actions">
            <a className="contact-phone-button" href="tel:+919818361761"><Phone size={16} aria-hidden="true" />Talk to us</a>
            <a className="contact-whatsapp-button" href="https://wa.me/919818361761" target="_blank" rel="noopener noreferrer">WhatsApp us <ArrowUpRight size={17} strokeWidth={1.5} aria-hidden="true" /></a>
          </div>
        </div>

        <div className="contact-details-card">
          <div className="contact-map">
            <iframe
              title="The Golden Gate Hotel location map"
              src="https://www.google.com/maps?q=The+Golden+Gate+Hotel+Noida&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="contact-card-body">
            <div className="contact-detail">
              <MapPin className="contact-detail-icon" size={20} aria-hidden="true" />
              <div><h3>Find us in Noida</h3><p>Plot No. C-1/5, Block C, Sector 31, Noida, UP 201301<br />Near Sector 18 Metro Station</p></div>
            </div>
            <div className="contact-card-footer">
              <a href="https://maps.google.com/?q=The+Golden+Gate+Hotel+Noida" target="_blank" rel="noopener noreferrer">Get directions <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" /></a>
              <span><Clock3 size={15} aria-hidden="true" /> Open 24 hours</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
