import React from 'react'
import "./Contact.css"
import { Link } from "react-router-dom"
import { FaArrowRight } from "react-icons/fa";


function Contact() {
  return (
    <section className='contact'>

      <div className="contact-logo">
        <h1>INITIATE <span>DIALOGUE</span></h1>
        <p>ARCHITECTING DIGITAL EXPERIENCES THROUGH PRECISION</p>
      </div>
      <div className="email">

        <div className="input">
          <h3>IDENTIFIER</h3>
          <input type="text" placeholder='YOUR FULL NAME' />
        </div>

        <div className="input">
          <h3>ELECTRONIC MAIL</h3>
          <input type="text" placeholder='EMAIL@DOMAIN.COM' />
        </div>

        <div className="input">
          <h3>TRANSMISSION.</h3>
          <textarea placeholder='DESCRIBE YOUR VISION...'></textarea>
        </div>
        <button className='email-button'>SEND SIGNAL <FaArrowRight /></button>
      </div>
      <div className="email-cordinates">
        <div className="email-links">
          <a href="">GITHUB</a>
          <a href="">LINKEDIN</a>
          <a href="">TELEGRAM</a>
        </div>
        <p>LOC: 52.5200° N, 13.4050°</p>
      </div>
    </section>
  )
}

export default Contact
