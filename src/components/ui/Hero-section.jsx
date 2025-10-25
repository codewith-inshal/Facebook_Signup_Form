import React from 'react'
import './hero-section.css'
function HeroSection() {
  return (
      <section id="hero-section" class="width-alignment">
      <div class="hero-content">
        <div class="hero-section-text">
          <h1>Make Your Business</h1>
          <h1>More Profitable</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam
            assumenda ea quo cupiditate facere deleniti fuga officia.
          </p>
          <div class="hero-button">
            <button>Get Started</button>
          </div>
        </div>
        <div class="hero-section-img">
          <img src="hero-section.svg" alt="" />
        </div>
      </div>
    </section>
  )
}

export default HeroSection
