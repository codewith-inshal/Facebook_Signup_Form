import React from 'react'
import './contact.css'
function ContactSection() {
  return (
    <section class="contact-section">
      <div class="contact-container">
        <h2 class="section-title">Contact Us</h2>

        <div class="contact-form-box">
          <h3>Contact Form</h3>

          <form action="#">
            <div class="form-row">
              <div class="form-group">
                <label for="firstName">First Name</label>
                <input type="text" id="firstName" placeholder="" />
              </div>
              <div class="form-group">
                <label for="lastName">Last Name</label>
                <input type="text" id="lastName" placeholder="" />
              </div>
            </div>

            <div class="form-group full-width">
              <label for="email">Email</label>
              <input type="email" id="email" placeholder="" />
            </div>

            <div class="form-group full-width">
              <label for="subject">Subject</label>
              <input type="text" id="subject" placeholder="" />
            </div>

            <div class="form-group full-width">
              <label for="message">Message</label>
              <textarea
                id="message"
                rows="5"
                placeholder="Leave your message here..."
              ></textarea>
            </div>

            <button type="submit" class="btn-submit">Send Message</button>
          </form>
        </div>
      </div>

      <footer class="footer">
        <div class="social-icons">
          <a href="#"><i class="fab fa-facebook-f"></i></a>
          <a href="#"><i class="fab fa-twitter"></i></a>
          <a href="#"><i class="fab fa-instagram"></i></a>
          <a href="#"><i class="fab fa-linkedin-in"></i></a>
          <a href="#"><i class="fab fa-pinterest"></i></a>
        </div>
        <p>
          Copyright ©2025 All rights reserved | This template is made with ❤️ by
          <span>Colorlib</span>
        </p>
      </footer>
    </section>
  )
}

export default ContactSection
