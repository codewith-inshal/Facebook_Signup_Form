import React from 'react'
import './blog.css'
function BlogSection() {
  return (
    <section class="blog-section width-alignment">
      <h2>Blog Posts</h2>

      <div class="blog-container">

        <div class="blog-card">
          <img src="blog1.webp" alt="Blog image" />
          <div class="blog-content">
            <h3>Make Your Business More Profitable</h3>
            <div class="blog-meta">
              <span>Ham Brook</span>
              <span>•</span>
              <span>Jan 18, 2019</span>
              <span>•</span>
              <a href="#">News</a>
            </div>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus
              eligendi nobis ea maiores sapiente veritatis reprehenderit
              suscipit quaerat rerum voluptatibus a eius.
            </p>
            <a href="#" class="read-more">Continue Reading...</a>
          </div>
        </div>


        <div class="blog-card">
          <img src="blog2.webp" alt="Blog image" />
          <div class="blog-content">
            <h3>Make Your Business More Profitable</h3>
            <div class="blog-meta">
              <span>James Phelps</span>
              <span>•</span>
              <span>Jan 18, 2019</span>
              <span>•</span>
              <a href="#">News</a>
            </div>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus
              eligendi nobis ea maiores sapiente veritatis reprehenderit
              suscipit quaerat rerum voluptatibus a eius.
            </p>
            <a href="#" class="read-more">Continue Reading...</a>
          </div>
        </div>
        <div class="blog-card">
          <img src="blog3.webp" alt="Blog image" />
          <div class="blog-content">
            <h3>Make Your Business More Profitable</h3>
            <div class="blog-meta">
              <span>James Phelps</span>
              <span>•</span>
              <span>Jan 18, 2019</span>
              <span>•</span>
              <a href="#">News</a>
            </div>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus
              eligendi nobis ea maiores sapiente veritatis reprehenderit
              suscipit quaerat rerum voluptatibus a eius.
            </p>
            <a href="#" class="read-more">Continue Reading...</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BlogSection
