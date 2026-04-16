import React from 'react'
import "./About.css"
import about from "./assets/about.png"
import home from "./assets/home.png"
import money from "./assets/money.png"
import brush from "./assets/brush.png"

function About() {
  return (
    <section className='about'>
      <div className="about-hero">
        <div className="about-hero-text">
          <h1 className='about-logo'>
            ARCHITECTING
            <br />
            <span>
              FLAWLESS
              SYSTEMS.
            </span>
          </h1>
          <p>Based in the intersection of aesthetics and logic, I curate digital
            experiences that feel as precise as they are performant. A decade
            of refining the craft across the stack.</p>
        </div>
        <div className="about-hero-img">
          <img src={about} alt="bu yerda rasim bor" loading='lazy' />
        </div>
      </div>
      <div className="about-experience">
        <div className="experience-btns">
          <button>EXPERIENCE</button>
          <button>EDUCATION</button>
          <button>TECH STACK</button>
        </div>
        <div className="about-experience-cards">
          <div className="cards-first">
            <div className="about-experience-card">
              <div className="experience-card-header">
                <div className="card-header-text">
                  <span>2021 — PRESENT</span>
                  <h3>PRINCIPAL ENGINEER</h3>
                  <p>Global Cloud Solutions</p>
                </div>
                <img src={home} alt="bu yerda rasim bor" loading='lazy' />
              </div>
              <p>Leading the architectural transition from monolith to microservices. Mentoring senior
                staff and defining technical standards for a team of 45+ engineers. Reduced
                infrastructure costs by 32% through intelligent container orchestration.</p>
            </div>
            <div className="experience-year">
              <h3>08+</h3>
              <p>YEARS OF DOMINANCE</p>
            </div>
          </div>
          <div className="cards-second">
            <div className="about-experience-card cards-second-one">
              <div className="experience-card-header">
                <div className="card-header-text">
                  <span>2018 — 2021</span>
                  <h3>SENIOR FULLSTACKR</h3>
                  <p>Fintech Innovation Lab</p>
                </div>
                <img src={money} alt="bu yerda rasim bor" loading='lazy' />
              </div>
              <p>Pioneered the development of high-frequency trading
                dashboards using React and WebSockets.</p>
            </div>
            <div className="about-experience-card cards-second-one">
              <div className="experience-card-header">
                <div className="card-header-text">
                  <span>2016 — 2018</span>
                  <h3>UX DEVELOPER</h3>
                  <p>Creative Agency X</p>
                </div>
                <img src={brush} alt="bu yerda rasim bor" loading='lazy' />
              </div>
              <p>Bridged the gap between high-fidelity design and production
                code for luxury automotive brands.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="about-armory">
           <h3 className="armory-logo">
            THE ARMORY
           </h3>
           <div className="armory-cards">
            <div className="armory-card">
              <div className="armory-card-header">
                <div></div>
                <h3>FRONTEND CORE</h3>
              </div>
              <div className="armory-card-text">
                <span>REACT / NEXT.JS</span>
                <span>TYPESCRIPT</span>
                <span>TAILWIND CSS</span>
                <span>THREE.JS</span>
              </div>
            </div>
             <div className="armory-card">
              <div className="armory-card-header">
                <div style={{backgroundColor:"#FFB786"}}></div>
                <h3 style={{color:"#FFB786"}}>BACKEND SYSTEMS</h3>
              </div>
              <div className="armory-card-text">
                <span>NODE.JS</span>
                <span>POSTGRESQL</span>
                <span>REDIS</span>
                <span>GRAPHQL</span>
              </div>
            </div>
             <div className="armory-card">
              <div className="armory-card-header">
                <div></div>
                <h3>DEVOPS & CLOUD</h3>
              </div>
              <div className="armory-card-text">
                <span>AWS / GCP</span>
                <span>DOCKER</span>
                <span>KUBERNETES</span>
                <span>TERRAFORM</span>
              </div>
            </div>

           </div>
      </div>
    </section>
  )
}

export default About
