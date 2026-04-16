import React from 'react'
import "./Home.css"
import { Link } from 'react-router-dom'
import neural from "./assets/neural.png"
import quantium from "./assets/quantum.png"
import system from "./assets/system.png"
import { MdArrowOutward } from "react-icons/md";


function Home() {
  return (
    <section className='home'>
      <div className="hero">
        <span>FULL STACK ARCHITECT</span>
        <h1>JASURBEK <span>ERGASHEV.</span></h1>
        <p>Architecting high-performance digital ecosystems with a
          focus on semantic precision and kinetic motion.</p>
        <div className="hero-buttons">
          <button className='hero-project'><Link to="/projects">VIEW PROJECTS</Link></button>
          <button className='hero-contact'><Link to="/contact" >CONTACT ME</Link></button>
        </div>
      </div>
      <div className="experience">
        <div className="experience-card">
          <h3>08+</h3>
          <p>YEARS EXPERIENCE</p>
        </div>
        <div className="experience-card">
          <h3>142</h3>
          <p>PROJECTS COMPLETED</p>
        </div>
        <div className="experience-card">
          <h3>12</h3>
          <p>GLOBAL AWARDS</p>
        </div>
      </div>
      <div className="manifestos">
        <div className="manifestos-header">
          <h3 className='manifestos-logo'>FEATURED <span>MANIFESTOS</span></h3>
          <a href="#">EXPLORE ALL WORK</a>
        </div>
        <div className="manifestos-cards">
          <div className="manifestos-card">
            <img src={neural} alt="Neural" loading='lazy' />
            <span>BLOCKCHAIN / WEB3</span>
            <h3>NEURAL_TRUST</h3>
            <p>A decentralized identity protocol leveraging zero-
              knowledge proofs for hyper-secure user…</p>
          </div>
          <div className="manifestos-card">
            <img src={quantium} alt="Quantium" loading='lazy' />
            <span>FINTECH / AI</span>
            <h3>QUANTIUM</h3>
            <p>Predictive liquidity modeling engine using real-
              time market data and neural network analysis.</p>
          </div>
        </div>
      </div>
      <div className="system">
        <div className="system-img">
          <img src={system} alt="bu yerda rasim bor" loading='lazy' />
        </div>
        <div className="system-text">
          <div className="system-background"></div>
          <h3>SYSTEM
            OVERRIDE.</h3>
          <p>My latest masterwork: A custom-built reactive framework that
            reduces bundle size by 70% without compromising on kinetic
            animation performance or DX.</p>
          <div className="system-knowledge">
            <div className="system-knowledge-card">
              Rust
            </div>
            <div className="system-knowledge-card">
              WEBASSEMBLY
            </div>
            <div className="system-knowledge-card">
              TYPESCRIPT
            </div>
          </div>
          <div className="system-btn">
            DEEP DIVE CASE STUDY
            <Link className='system-arrow' to="/projects"><MdArrowOutward /></Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home
