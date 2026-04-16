import React from 'react'
import "./Footer.css"
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className='footer'>
      <p>© 2024 CURATOR ARCHITECT. BUILT WITH KINETIC PRECISION.</p>
      <ul className='footer-ul'>
        <li>
          <a href="https://github.com">GITHUB</a>
        </li>
        <li>
         <a href="https://linkedin.com">LINKEDIN</a>
        </li>
        <li>
          <a href="https://readcv.com">READCV</a>
        </li>
      </ul>
    </footer>
  )
}

export default Footer
