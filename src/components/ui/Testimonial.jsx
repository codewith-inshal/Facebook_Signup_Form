import React from 'react'
import './testimonial.css'
function TestimonialSection() {
  return (
    <section class="testimonials-section">
      <h2>Testimonials</h2>
      <div class="testimonial-card">
        <img
          src="testimonial-pic.webp"
          alt="Client photo"
          class="testimonial-img"
        />
        <p class="testimonial-text">
          “Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur
          unde reprehenderit aperiam quaerat fugiat repudiandae explicabo animi
          minima fuga beatae illum eligendi incidunt consequatur. Amet dolores
          excepturi earum unde iusto.”
        </p>
        <h4 class="testimonial-name">John Smith</h4>

        <div class="testimonial-dots">
          <span class="dot active"></span>
          <span class="dot"></span>
          <span class="dot"></span>
        </div>
      </div>
    </section>
  )
}

export default TestimonialSection
