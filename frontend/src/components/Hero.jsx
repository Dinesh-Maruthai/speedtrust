// components/Hero.jsx
import React, { useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Hero.css';
import childrensImage from '../assets/childrens.jpg';
import { updateSEO } from "../utils/seo/seo";

const Hero = () => {
  const ringsRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const rings = ringsRef.current;
    if (rings) {
      const ringElements = rings.children;
      Array.from(ringElements).forEach((ring, index) => {
        ring.style.animation = `ringPulse ${3 + index * 0.5}s ease-in-out infinite`;
        ring.style.animationDelay = `${index * 0.2}s`;
      });
    }
  }, []);

  const handleDonateClick = (e) => {
    e.preventDefault();
    navigate('/donate');
  };

  useEffect(() => {
    updateSEO({
      title: "Speed Trust | NGO Supporting Education",
      description:
        "Speed Trust supports education, community welfare and social development initiatives.",
      path: "/",
    });
  }, []);


  return (
    <section className="hero">
      {/* concentric rings */}
      <div className="hero-rings" aria-hidden="true" ref={ringsRef}>
        <div className="ring"></div>
        <div className="ring"></div>
        <div className="ring"></div>
        <div className="ring"></div>
        <div className="ring"></div>
      </div>

      <div className="hero-content">
        {/* badges */}
       
        <div className="hero-badges">
          <div className="badge badge-1">
            <div className="badge-dot">
              <svg viewBox="0 0 12 12">
                <polyline points="2,6 5,9 10,3" stroke="#133215" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            Kallakurichi, Tamil Nadu
          </div>
          <div className="badge badge-2">
            <div className="badge-dot">
              <svg viewBox="0 0 12 12">
                <polyline points="2,6 5,9 10,3" stroke="#133215" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            Since 2009 — 15+ Years of Serving Children
          </div>
        </div>

        {/* title */}
        <h1 className="hero-title">
          SPEED TRUST<br />in <em>Kallakurichi</em>
        </h1>

        {/* description */}
        <p className="hero-desc">
          <strong>Social Public Education and Economic Development Trust</strong> — serving Mentally Disabled and street children from rural, tribal, and underprivileged communities in Kallakurichi District, Tamil Nadu since 2009.
          Registered under the Indian Trusts Act 1882, we provide free residential care, special education, food, clothing, and shelter — 100% at no cost to families.
        </p>

        {/* CTA buttons */}
        <div className="hero-btns">
          <a href="/donate" className="btn btn-primary" onClick={handleDonateClick}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
              <path d="M12 8v8M8 12h8" />
            </svg>
            Donate Now

          </a>
        </div>
      </div>

      {/* scroll hint */}
      <div className="scroll-hint" aria-hidden="true">
        <span>Scroll</span>
        <div className="scroll-arrow">
          <svg viewBox="0 0 14 14" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="2,5 7,10 12,5" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;