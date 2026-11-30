// components/AboutUs.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './AboutUs.css';
import { updateSEO } from "../utils/seo/seo";


const AboutUs = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState({
    reveal: false,
    revealLeft: false,
    revealRight: false
  });
  
  const sectionRef = useRef(null);

  // State data - easily customizable
  const [aboutData, setAboutData] = useState({
    // Section label
    sectionLabel: 'About Us',
    
    // Title section
    title: 'Who We',
    titleHighlight: 'Are',
    
    // Full name badge
    fullName: 'Social Public Education and Economic Development Trust',
    
    // Main description
    description: `Social Public Education and Economic Development Trust (SPEED TRUST) was founded in 2009 by Mr. P. Sivasuriyan (D.M.E, M.A, M.S.W.) in cooperation with seven members. Registered under the Indian Trusts Act 1882 at the Kallakurichi Sub-Registrar Office, we serve Mentally Disabled and street children from rural, tribal, and underprivileged communities in the age group of 6–18 years across Kallakurichi District, Tamil Nadu, India.`,
    
    // Pillars/Highlights
    pillars: [
      {
        icon: '🤝',
        text: 'Running a Residential Special Home for ',
        highlight: '40 Mentally Disabled children',
        suffix: ' (age 6–18) at Aadhi Special School, Kallakurichi — operational since July 2010.'
      },
      {
        icon: '🏫',
        text: 'Residential School at Alathur Village for ',
        highlight: '75 orphaned & street children',
        suffix: ' (age 6–14) under Samagra Shiksha Abhiyan, Sankarapuram Taluk.'
      },
      {
        icon: '🔍',
        text: 'Surveys found ',
        highlight: '187 Disabled & 349 Street Children',
        suffix: ' across 5 blocks — all receive 100% free food, shelter, clothing & education.'
      }
    ],
    
    // Button
    buttonText: 'Read More About Us',
    buttonLink: '/about',
    
    // Image section
    imagePlaceholder: true,
    imageUrl: "/img1.jpg", // Set to image URL when available
    imageAlt: 'Speed Trust Campus and Children',
    
    // Stat badges
    badges: [
      {
        number: '536+',
        label: 'Children Supported',
        position: 'bottom-left',
        delay: 'd2'
      },
      {
        number: '15+ Yrs',
        label: 'Since 2009',
        position: 'top-right',
        delay: 'd3'
      }
    ]
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible({
              reveal: true,
              revealLeft: true,
              revealRight: true
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Function to update about data (can be called from parent or form)
  const updateAboutData = (newData) => {
    setAboutData(prev => ({ ...prev, ...newData }));
  };

  useEffect(() => {
    updateSEO({
      title: "Speed Trust | NGO Supporting Education",
      description:
        "Speed Trust supports education, community welfare and social development initiatives.",
      path: "/",
    });
  }, []);

  // Function to update pillars
  const updatePillar = (index, newPillar) => {
    const updatedPillars = [...aboutData.pillars];
    updatedPillars[index] = { ...updatedPillars[index], ...newPillar };
    setAboutData(prev => ({ ...prev, pillars: updatedPillars }));
  };

  // Function to update badges
  const updateBadge = (index, newBadge) => {
    const updatedBadges = [...aboutData.badges];
    updatedBadges[index] = { ...updatedBadges[index], ...newBadge };
    setAboutData(prev => ({ ...prev, badges: updatedBadges }));
  };

  const handleReadMore = (e) => {
    e.preventDefault();
    navigate('/about');
  };

  return (
    <section className="about-section" ref={sectionRef}>
      <div className="about-grid">
        {/* ── LEFT: TEXT ── */}
        <div className="about-left">
          <div className={`sec-eyebrow ${isVisible.reveal ? 'visible' : ''}`}>
            {aboutData.sectionLabel}
          </div>

          <h2 className={`about-title ${isVisible.reveal ? 'visible d1' : ''}`}>
            {aboutData.title} <em>{aboutData.titleHighlight}</em>
          </h2>

          <span className={`about-full-name ${isVisible.reveal ? 'visible d2' : ''}`}>
            {aboutData.fullName}
          </span>

          <p className={`about-body ${isVisible.reveal ? 'visible d2' : ''}`}>
            {aboutData.description.split('SPEED TRUST').map((part, i) => (
              <React.Fragment key={i}>
                {part}
                {i === 0 && <strong>SPEED TRUST</strong>}
              </React.Fragment>
            ))}
          </p>

          {/* Pillars */}
          <div className="pillars">
            {aboutData.pillars.map((pillar, index) => (
              <div 
                key={index}
                className={`pillar-item ${isVisible.reveal ? `visible d${index + 2}` : ''}`}
              >
                <div className="pillar-icon">{pillar.icon}</div>
                <span className="pillar-text">
                  {pillar.text}
                  <em>{pillar.highlight}</em>
                  {pillar.suffix}
                </span>
              </div>
            ))}
          </div>

          {/* Read More Button */}
          <a 
            href={aboutData.buttonLink} 
            className={`read-more-btn ${isVisible.reveal ? 'visible d4' : ''}`}
            onClick={handleReadMore}
          >
            {aboutData.buttonText}
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4"/>
            </svg>
          </a>
        </div>

        {/* ── RIGHT: IMAGE ── */}
        <div className={`about-right ${isVisible.revealRight ? 'visible' : ''}`}>
          <div className="img-accent-dot"></div>

          <div className="img-frame">
            {aboutData.imagePlaceholder && !aboutData.imageUrl ? (
              <div className="img-placeholder">
                <svg viewBox="0 0 24 24" fill="none" stroke="#92B775" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="3"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <polyline points="21,15 16,10 5,21"/>
                </svg>
                <span>Your Photo Here</span>
              </div>
            ) : (
              <img 
                src={aboutData.imageUrl} 
                alt={aboutData.imageAlt}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            )}
          </div>

          {/* Stat badges */}
          {aboutData.badges.map((badge, index) => (
            <div 
              key={index}
              className={`${badge.position === 'bottom-left' ? 'img-stat-badge' : 'img-stat-badge2'} ${isVisible.reveal ? `visible ${badge.delay}` : ''}`}
            >
              <div className={badge.position === 'bottom-left' ? 'isb-num' : 'isb2-num'}>
                {badge.number}
              </div>
              <div className={badge.position === 'bottom-left' ? 'isb-label' : 'isb2-label'}>
                {badge.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutUs;