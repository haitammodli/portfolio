import React from 'react';

const Contact = () => {
  return (
    <section id="contact" style={{ textAlign: 'center', minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div className="container">
        <h2 style={{ marginBottom: '1rem', color: 'var(--accent-color)', fontSize: '1.25rem' }}>
          05. What's Next?
        </h2>
        <h3 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Get In Touch</h3>
        <p style={{ maxWidth: '600px', margin: '0 auto 3rem auto', fontSize: '1.125rem' }}>
          Currently seeking a full-time software engineering position. Whether you have a question, a project idea, or just want to say hi, my inbox is always open. Let's build something great together!
        </p>
        <a href="mailto:haytam.modli2004@gmail.com" className="btn btn-primary" style={{ fontSize: '1.125rem', padding: '1rem 2rem' }}>
          Say Hello
        </a>
        
        <div style={{ marginTop: '5rem', display: 'flex', justifyContent: 'center', gap: '2rem' }}>
          <a href="https://linkedin.com/in/haitam-modli" target="_blank" rel="noreferrer" aria-label="LinkedIn" style={{ color: 'var(--text-muted)' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
          </a>
          <a href="https://github.com/haitammodli" target="_blank" rel="noreferrer" aria-label="GitHub" style={{ color: 'var(--text-muted)' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
