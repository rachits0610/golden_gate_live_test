import Image from "next/image";
import "./TestimonialsSection.css";
import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    quote: "Was looking for an affordable guest house near Sector 18 and found this place. Simple rooms, no unnecessary extras, but everything worked exactly as it should.",
    name: "Rohit Verma",
    image: "/img/hotellobby.jpg",
    imageAlt: "The Golden Gate Hotel lobby",
  },
  {
    quote: "Stayed here for 2 nights during a work trip. Rooms were clean, Wi-Fi worked fine, and the front desk helped me sort a late checkout without any fuss. Good value for the price.",
    name: "Ankit Sharma",
    image: "/img/deluxe-room.png",
    imageAlt: "Deluxe room at The Golden Gate Hotel",
  },
  {
    quote: "We booked the banquet hall for my sister’s engagement and it turned out really well. The staff managed everything from seating to catering, and guests didn’t have a single complaint.",
    name: "Priya Nair",
    image: "/img/hotel-exterior.png",
    imageAlt: "The Golden Gate Hotel exterior",
  },
] as const;

export function TestimonialsSection() {
  return (
    <section className="section-six" aria-labelledby="reviews-title">
      <div className="section-six-inner home-content-container">
        <h2 id="reviews-title" className="section-six-title">Word of Mouth, <em>Mostly.</em></h2>
        <div className="testimonial-grid">
          {TESTIMONIALS.map((testimonial) => (
            <article className="testimonial-card" key={testimonial.name}>
              <div className="testimonial-image-wrap"><Image src={testimonial.image} alt={testimonial.imageAlt} fill sizes="(max-width: 767px) 100vw, 33vw" className="testimonial-image" /></div>
              <div className="testimonial-body">
                <p className="testimonial-quote">“{testimonial.quote}”</p>
                <footer className="testimonial-author">
                  <span><strong>{testimonial.name}</strong><span> · Guest</span></span>
                  <span className="testimonial-stars" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, star) => <Star key={star} size={15} fill="currentColor" strokeWidth={1.5} aria-hidden="true" />)}</span>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
