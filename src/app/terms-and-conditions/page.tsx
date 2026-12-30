import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsAndConditionsPage() {
  return (
    <main className="static-page privacy-policy-page terms-page">
      <header className="terms-hero"><h1>Terms &amp; Conditions</h1></header>
      <div className="terms-content privacy-policy-content">
          <section>
            <h2>Check-in &amp; Check-out</h2>
            <ul>
              <li>Standard check-in time: 2:00 PM onwards.</li>
              <li>Standard check-out time: 12:00 PM.</li>
              <li>Guests arriving before 9:00 AM may be required to reserve their room from the previous night.</li>
              <li>Reservations will be held until 6:00 PM on the day prior to arrival, subject to availability thereafter.</li>
            </ul>
          </section>

          <section>
            <h2>Early Check-in Policy</h2>
            <ul>
              <li>Before 6:00 AM – 100% of the applicable room tariff.</li>
              <li>6:00 AM to 9:00 AM – 50% of the applicable room tariff.</li>
              <li>9:00 AM to 12:00 PM – 25% of the applicable room tariff.</li>
              <li>12:00 PM to 2:00 PM – Complimentary, subject to availability.</li>
            </ul>
          </section>

          <section>
            <h2>Late Check-out Policy</h2>
            <ul>
              <li>Until 1:00 PM – Complimentary, subject to availability.</li>
              <li>1:00 PM to 3:00 PM – 25% of the applicable room tariff.</li>
              <li>3:00 PM to 6:00 PM – 50% of the applicable room tariff.</li>
              <li>After 6:00 PM – Full night&apos;s room tariff.</li>
            </ul>
            <p>All early check-in and late check-out requests are subject to room availability and prior confirmation from the hotel.</p>
            <p className="terms-note"><strong>Note:</strong> The timings and charges are based on the reference provided and must be confirmed with Golden Gate Hotel before publishing. In particular, clarify whether arrivals between 6:00 AM and 9:00 AM attract a 50% charge or require booking the previous night.</p>
          </section>

          <section><h2>Room Reservations</h2><p>Reservations are subject to room availability and confirmation by Golden Gate Hotel. Guests may be required to make an advance payment to secure their booking. Special requests will be accommodated wherever possible, subject to availability.</p></section>
          <section><h2>Payment and Taxes</h2><p>Guests are required to settle room charges and any additional expenses as per the agreed payment terms. Applicable taxes will be charged in accordance with government regulations.</p></section>
          <section><h2>Guest Identification</h2><p>All guests must provide valid government-issued photo identification upon arrival. International guests are required to present a valid passport and visa or other applicable travel documents.</p></section>
          <section><h2>Visitor Policy</h2><p>Visitors are permitted in accordance with the hotel&apos;s security and guest privacy policies. Additional occupants must register at the reception and may be subject to extra accommodation charges.</p></section>
          <section><h2>Cancellation and Booking Amendments</h2><p>Changes to reservations, cancellations, early departures and no-shows will be governed by the booking conditions communicated at the time of confirmation, subject to applicable laws. Cancellation charges may apply as per the agreed terms.</p></section>
          <section><h2>Corporate Bookings</h2><p>Corporate reservations are subject to mutually agreed rates, payment arrangements and billing instructions. Any additional expenses not covered under corporate arrangements must be settled by the guest.</p></section>
          <section><h2>Meetings and Banquet Bookings</h2><p>Reservations for corporate meetings, conferences, social gatherings and banquet events are subject to venue availability, advance payment requirements and mutually agreed event terms.</p></section>
          <section><h2>Children and Extra Occupancy</h2><p>Accommodation for children, additional guests and extra beds is subject to room capacity, availability and applicable charges.</p></section>
          <section><h2>Guest Responsibilities</h2><p>Guests are expected to respect hotel property, maintain appropriate conduct and comply with hotel policies throughout their stay. Guests may be held responsible for damage caused to hotel property by them.</p></section>
          <section><h2>Changes to Terms and Conditions</h2><p>Golden Gate Hotel reserves the right to revise these terms periodically, subject to applicable laws and existing confirmed booking arrangements.</p></section>
          <section><h2>Governing law</h2><p>These terms and conditions shall be governed and construed in accordance with the laws of India, whose courts shall have exclusive jurisdiction.</p></section>
          <div className="terms-contact-callout">
            <div>
              <h2>Have Questions?</h2>
              <p>If you have any questions regarding our Terms &amp; Conditions, please feel free to reach out to our team.</p>
            </div>
            <Link href="/contact" className="terms-contact-button">Contact us <span aria-hidden="true">→</span></Link>
          </div>
      </div>
    </main>
  );
}
