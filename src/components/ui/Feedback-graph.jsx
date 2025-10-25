import React from 'react'
import './feedback-graph.css'
function FeedBackGraph() {
  return (
   <section class="feedback-section right-illustration width-alignment">
      <div class="content">
        <h2>Communicate and<br />gather feedback</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem
          neque nisi architecto autem molestias corrupti officia veniam
        </p>

        <div class="testimonial-card">
          <div class="user">
            <img src="https://i.pravatar.cc/100?img=48" alt="User photo" />
            <div>
              <h4>Kimberly Gush</h4>
              <span>Co-Founder, XYZ Inc.</span>
            </div>
          </div>
          <blockquote>
            “Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus
            vitae ipsa asperiores inventore aperiam iure?”
          </blockquote>
        </div>
      </div>

      <div class="illustration">
        <img src="graph.svg" alt="Tablet chart illustration" />
      </div>
    </section>
  )
}

export default FeedBackGraph
