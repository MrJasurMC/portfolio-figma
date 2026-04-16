import React from 'react'
import './Header.css'
import logo from "./assets/logo.png"
import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className='header'>
      <div className="header-logo">
        <img src={logo} alt="Logo" />
        <h1>THE DIGITAL CURATOR</h1>
      </div>
      <nav>
        <ul className="header-ul">
          <li>
            <Link to="/">HOME</Link>
          </li>
          <li>
            <Link to="/projects">PROJECTS</Link>
          </li>
          <li>
            <Link to="/about">ABOUT</Link>
          </li>
          <li>
            <Link to="/contact">CONTACT</Link>
          </li>
        </ul>
      </nav>
      <div className="header-button">
        LET'S TALK
      </div>
    </header>
  )
}

export default Header
