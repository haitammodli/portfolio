import React from 'react';
import profilePic from '../assets/profile.jpg';

const About = () => {
  return (
    <section id="about" style={{ backgroundColor: 'var(--card-bg)' }}>
      <div className="container">
        <h2 style={{ marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ color: 'var(--accent-color)', fontSize: '1.5rem' }}>01.</span> About Me
        </h2>
        
        <div className="grid grid-2" style={{ alignItems: 'center' }}>
          <div>
            <p>
              I am a 5th-year engineering student at EMSI (MIAGE program), specializing in software development and AI-driven applications. 
              My goal is to build scalable, robust software solutions that solve real-world problems.
            </p>
            <p>
              I have hands-on experience through various internships and academic projects, working with technologies like Java, Spring Boot, React, and Python.
              I thrive in environments where I can leverage my problem-solving skills, whether it's optimizing API response times or integrating machine learning models into web applications.
            </p>
            <p>
              Currently, I am seeking a full-time job position where I can contribute to impactful projects and continue to grow as an engineer.
            </p>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ 
              position: 'relative', 
              width: '100%', 
              maxWidth: '320px',
              aspectRatio: '3/4',
              borderRadius: '2rem 2rem 10rem 10rem',
              overflow: 'hidden',
              border: '2px solid var(--accent-color)',
              boxShadow: 'var(--glass-shadow)',
              backgroundColor: 'var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <img 
                src={profilePic} 
                alt="Haitam Modli" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
