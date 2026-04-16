import React from 'react'
import { Link } from "react-router-dom"
import "./Projects.css"
import neural from "./assets/neural.png"
import { FaArrowRight } from "react-icons/fa";
import kinetik from "./assets/kinetik.png"
import fluid from "./assets/fluid.png"
import archive from "./assets/archive.png"

function Projects() {
  return (
    <section className='projects'>
      <div className="projects-hero">
        <span className='projects-hero-span'>PORTFOLIO COLLECTION</span>
        <h1 className='projects-h'>SELECTED<span>WORKS.</span></h1>
        <p>An archive of technical explorations and architectural achievements in the
          digital realm. Every line of code is a brushstroke.</p>
      </div>
      <div className="projects-cards">
        <div className="project-card">
          <img src={neural} alt="bu yerda rasim bor" loading='lazy' />
          <div className="project-card-text">
            <h4>TYPESCRIPT <span>THREE.JS</span></h4>
            <h3>NEURAL_DASH</h3>
            <p>A real-time data visualization engine
              processing millions of synaptic triggers per
              second with sub-millisecond latency.</p>
            <Link to="/">EXPLORE CASE STUDY<FaArrowRight />
            </Link>
          </div>
        </div>
        <div className="project-card">
          <img src={kinetik} alt="bu yerda rasim bor" loading='lazy' />
          <div className="project-card-text">
            <h4>RUST <span>WEBASSEMBLY</span></h4>
            <h3>KINETIC_CORE</h3>
            <p>High-performance graphics compiler built for
              the modern web, bridging the gap between
              hardware and high-level interaction.</p>
            <Link to="/">EXPLORE CASE STUDY<FaArrowRight />
            </Link>
          </div>
        </div>
        <div className="project-card">
          <img src={fluid} alt="bu yerda rasim bor" loading='lazy' />
          <div className="project-card-text">
            <h4>GO <span>GRPC</span></h4>
            <h3>FLUID_STATE</h3>
            <p>Distributed state management for global-scale
              applications, ensuring consistency across a
              decentralized cluster.</p>
            <Link to="/">EXPLORE CASE STUDY<FaArrowRight />
            </Link>
          </div>
        </div>
      </div>
      <div className="archive">
        <div className="archive-img">
          <img src={archive} alt="bu yerda rasim bor" loading='lazy' />
        </div>
        <div className="archive-text">
          <span>SIGNATURE PROJECT</span>
          <h3>THE_ARCHIVE_V2</h3>
          <p>A reimagined digital gallery system using AI-driven spatial layout
            algorithms to create non-linear browsing experiences for complex
            metadata. Built with custom WebGL shaders and a bespoke micro-
            frontend architecture.</p>
            <div className="archive-sources">
              <div className="archive-sources-card">
                <span>BACKEND</span>
                <h3>Node.js / Redis</h3>
              </div>
              <div className="archive-sources-card">
                <span>FRONTEND</span>
                <h3>Next.js 14 / GLSL</h3>
              </div>
              <div className="archive-sources-card borderless">
                <span>BACKEND</span>
                <h3>Kubernetes / GCP</h3>
              </div>
            </div>
            <button><Link to="/modal">VIEW LIVE DEMO</Link></button>
        </div>
      </div>
    </section>
  )
}

export default Projects
