import React from 'react';

const Hero = () => {
  return (
    <section id="hero" style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center',
      paddingTop: '80px'
    }}>
      <div className="container">
        <div style={{ maxWidth: '800px' }}>
          <p style={{ color: 'var(--accent-color)', fontWeight: '600', marginBottom: '1rem', fontSize: '1.125rem' }}>
            Hi, my name is
          </p>
          <h1 style={{ marginBottom: '1rem' }}>Haitam Modli.</h1>
          <h2 style={{ color: 'var(--text-muted)' }}>I build elegant digital solutions.</h2>
          <p style={{ fontSize: '1.25rem', marginTop: '1.5rem', maxWidth: '600px' }}>
            I'm an engineering student specializing in robust software development and AI-driven applications. 
            Currently bringing ideas to life using Java, Spring Boot, React, and Python.
          </p>
          <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem' }}>
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-outline">Get In Touch</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
