import React from 'react'
import "./Modal.css"
import { Link } from "react-router-dom"
import { FaArrowLeft } from "react-icons/fa";
import { LuSquareArrowOutUpRight } from "react-icons/lu";
import { RiCodeView } from "react-icons/ri";
import { FaLongArrowAltRight } from "react-icons/fa";
import { CiCircleCheck } from "react-icons/ci";



function Modal() {
  return (
    <section className='modal'>
      <Link className='back' to="/projects"><FaArrowLeft />
        BACK TO ARCHIVE</Link>
      <div className="modal-header">
        <div className="modal-header-logo">
          <h1>SYNTHETIC
            NEURAL MESH</h1>
          <div className="modal-logo">
            <span>REAL-TIME VISUALIZATION</span>
            <span>AI ARCHITECTURE</span>
            <span>WEBGL</span>
          </div>
        </div>
        <div className="release">
          <span>RELEASE DATE</span>
          <h3>OCTOBER 2024</h3>
          <div className="release-buttons">
            <button className='live'><Link to="https://theetherealmarketplace.netlify.app/">LIVE DEMO <LuSquareArrowOutUpRight />
            </Link></button>
            <button className='view'><Link to="https://github.com/mrjasurmc">VIEW SOURCE <RiCodeView />
            </Link></button>
          </div>
        </div>
      </div>
      <div className="modal-description">
        <div className="first-description">
          <div className="first-description-des">
            <span>INTRODUCTION</span>
            <p>Synthetic Neural Mesh is an experimental data
              visualization engine designed to map the complexity of
              neural networks in three-dimensional space. Built for
              high-performance browser environments, it processes
              over 100,000 concurrent data points using custom GLSL
              shaders.</p>
          </div>
          <div className="first-description-technic">
            <span>TECHNICAL CORE</span>
            <div className="technic-cards">
              <div className="technic-card">
                <span>FRAMEWORK</span>
                <h3>Next.js 14</h3>
              </div>
              <div className="technic-card">
                <span>GRAPHICS</span>
                <h3>Three.js / WebGL</h3>
              </div>
              <div className="technic-card">
                <span>STYLING</span>
                <h3>Tailwind CSS</h3>
              </div>
              <div className="technic-card">
                <span>PHYSICS</span>
                <h3>Ammo.js</h3>
              </div>
              <div className="technic-card">
                <span>LANGUAGE</span>
                <h3>TypeScript</h3>
              </div>
              <div className="technic-card">
                <span>SHADERS</span>
                <h3>GLSL / HLSL</h3>
              </div>
            </div>
          </div>
        </div>
        <div className="second-description first-description">
          <div className="second-description-des">
            <span className='second-span'>THE CHALLENGE</span>
            <p>Standard visualization tools struggle with the sheer density of modern AI models. The
              primary goal was to create a fluid, interactable interface that doesn't sacrifice technical
              precision for aesthetic appeal. We needed to solve for low-latency rendering of
              complex geometry while maintaining a 60fps frame rate on mobile devices.</p>
            <div className="optimizes">
              <div className="optimizes-card">
                <CiCircleCheck className='optimizes-icon'/>
                <p>Optimized vertex buffers for massive point-cloud rendering.</p>
              </div>
              <div className="optimizes-card">
                <CiCircleCheck className='optimizes-icon'/>
                <p>Implemented GPGPU (General-Purpose computing on GPU) for physics
                  calculations.</p>
              </div>
              <div className="optimizes-card">
                <CiCircleCheck className='optimizes-icon'/>
                <p>Custom motion-blur and bloom post-processing stack.</p>
              </div>
            </div>
          </div>
          <div className="second-description-technic">
            <span>Ready to explore?</span>
            <p>Interact with the full neural mesh directly in your browser
              with real-time API integration.</p>
            <Link to="/">LAUNCH EXPERIMENT <FaLongArrowAltRight />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
export default Modal