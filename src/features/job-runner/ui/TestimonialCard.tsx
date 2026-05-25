import './TestimonialCard.css';

export function TestimonialCard() {
  return (
    <div className="testimonial-card">
      <div className="testimonial-card__header">
        <span className="testimonial-card__stars" aria-label="5 stars">★★★★★</span>
        <span className="testimonial-card__author">John</span>
      </div>
      <p className="testimonial-card__quote">
        "I love this website! It makes practicing so easy and relaxing."
      </p>
    </div>
  );
}
