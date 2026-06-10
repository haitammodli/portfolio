import React from 'react';

const Experience = () => {
  const experiences = [
    {
      company: 'SDTM (Société de Transports du Maroc)',
      role: 'Software Engineering Intern (PFE)',
      date: 'Feb 2026 - Present',
      location: 'Casablanca, Morocco',
      details: [
        'Designing "Sysmo," an automated logistics platform using Spring Boot and Angular to digitize shipment workflows.',
        'Integrating Resend Java SDK for automated notifications and optimizing data persistence with PostgreSQL.'
      ]
    },
    {
      company: 'Digitalia Solution',
      role: 'Full-Stack Development Intern',
      date: 'July 2025 - Sept 2025',
      location: 'Casablanca, Morocco',
      details: [
        'Developed a React/Spring Boot portal with AI-driven Python services to automate social media management.',
        'Streamlined content scheduling and optimized API response times via RESTful service enhancements.'
      ]
    },
    {
      company: 'Lydec (Lydec-Diouri)',
      role: 'Telecommunications Intern',
      date: 'July 2024 - Aug 2024',
      location: 'Casablanca, Morocco',
      details: [
        'Analyzed LAN/WAN performance using SolarWinds and performed hardware switch configurations.'
      ]
    }
  ];

  return (
    <section id="experience">
      <div className="container">
        <h2 style={{ marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ color: 'var(--accent-color)', fontSize: '1.5rem' }}>02.</span> Where I've Worked
        </h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '800px', margin: '0 auto' }}>
          {experiences.map((exp, index) => (
            <div key={index} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <h3 style={{ margin: 0 }}>{exp.role}</h3>
                  <p style={{ color: 'var(--accent-color)', fontWeight: '500', margin: 0, marginTop: '0.25rem' }}>
                    {exp.company}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '500' }}>{exp.date}</span>
                  <span style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.9rem' }}>{exp.location}</span>
                </div>
              </div>
              <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-muted)' }}>
                {exp.details.map((detail, i) => (
                  <li key={i} style={{ marginBottom: '0.5rem' }}>{detail}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
