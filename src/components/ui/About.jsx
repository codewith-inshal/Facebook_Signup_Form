import React from 'react'
import './about.css'
function AboutSection() {
  return (
    <section class="about-section width-alignment">
      <div class="container">
        <div class="about-image">
          <img src="about-section.svg" alt="About illustration" />
        </div>
        <div class="about-content">
          <h2>About Us</h2>
          <h3>Our Mission</h3>
          <p>
            Eos cumque optio dolores excepturi rerum temporibus magni recusandae
            eveniet, totam omnis consectetur maxime quibusdam expedita dolorem
            dolor nobis dicta labore quaerat esse magnam unde, aperiam delectus!
            At maiores, itaque.
          </p>
          <ul class="about-list">
            <li>✔️ Laborum enim quasi at modi</li>
            <li>✔️ Ad at tempore</li>
            <li>✔️ Labore quaerat esse</li>
          </ul>
          <a href="#" class="btn">Learn More</a>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
