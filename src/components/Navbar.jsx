import React from 'react';
import './navbar.css';
function NavBar() {
  return (
          <nav class="navbar-parent width-alignment">
      <div id="navbar-content">
        <div class="logo">
          <h1>imagine<span>.</span></h1>
        </div>
        <div class="links">
          <li>
            <a href=""><span>Home</span></a>
          </li>
          <li><a href="">Features</a></li>
          <li><a href="">About Us</a></li>
          <li><a href="">Testimonials</a></li>
          <li><a href="">Blog</a></li>
          <li><a href="">Contact</a></li>
        </div>
      </div>
    </nav>
  )
}

export default NavBar
