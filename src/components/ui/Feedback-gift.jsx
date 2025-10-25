import React from 'react'
import './feedback-gift.css'
function FeedBackGift() {
  return (
    <section class="feedback-section width-alignment">
      <div class="illustration">
        <img
          src="gift-card.svg"
          alt="Illustration of feedback concept"
        />
      </div>

      <div class="content">
        <h2>Communicate and<br />gather feedback</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem
          neque nisi architecto autem molestias corrupti officia veniam.
        </p>

        <div class="testimonial-card">
          <div class="user">
            <img src="https://i.pravatar.cc/100?img=12" alt="User photo" />
            <div>
              <h4>Grey Simpson</h4>
              <span>Co-Founder, XYZ Inc.</span>
            </div>
          </div>
          <blockquote>
            “Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus
            vitae ipsa asperiores inventore aperiam iure?”
          </blockquote>
        </div>
      </div>
    </section>
  )
}

export default FeedBackGift
