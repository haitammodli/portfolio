import React from 'react';

const Skills = () => {
  const categories = [
    {
      title: 'Languages',
      skills: ['Java', 'Python', 'C#', 'PHP', 'Dart', 'C++', 'TypeScript', 'HTML/CSS', 'SQL']
    },
    {
      title: 'Frameworks',
      skills: ['Spring Boot', 'React.js', 'Next.js', 'Angular', 'Django', 'ASP.NET', 'Flutter']
    },
    {
      title: 'Tools & DevOps',
      skills: ['Docker', 'Oracle Cloud (OCI)', 'Azure', 'Git', 'Jenkins', 'Linux', 'SolarWinds']
    },
    {
      title: 'Data & AI',
      skills: ['Machine Learning', 'Deep Learning', 'Power BI', 'Business Intelligence']
    }
  ];

  const certifications = [
    'Oracle Cloud Infrastructure 2025 Certified DevOps Professional',
    'Machine Learning with Python (Coursera)',
    'React Basics',
    'Java & OOP',
    'OOP in C++',
    'Creative & Critical Thinking'
  ];

  return (
    <section id="skills" style={{ backgroundColor: 'var(--card-bg)' }}>
      <div className="container">
        <h2 style={{ marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ color: 'var(--accent-color)', fontSize: '1.5rem' }}>04.</span> Skills & Certifications
        </h2>
        
        <div className="grid grid-2">
          <div>
            <h3 style={{ marginBottom: '1.5rem' }}>Technical Arsenal</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {categories.map((cat, index) => (
                <div key={index}>
                  <h4 style={{ color: 'var(--accent-color)', fontSize: '1rem', marginBottom: '0.5rem' }}>{cat.title}</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {cat.skills.map((skill, i) => (
                      <span key={i} style={{ 
                        padding: '0.25rem 0.75rem', 
                        backgroundColor: 'var(--bg-color)', 
                        border: '1px solid var(--border-color)',
                        borderRadius: '9999px',
                        fontSize: '0.9rem',
                        color: 'var(--text-color)'
                      }}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '1.5rem' }}>Certifications</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {certifications.map((cert, index) => (
                <li key={index} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '0.1rem' }}>
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
            
            <h3 style={{ marginTop: '2.5rem', marginBottom: '1.5rem' }}>Languages</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <span className="card" style={{ padding: '1rem', flex: 1, minWidth: '120px', textAlign: 'center' }}>
                <strong style={{ display: 'block', color: 'var(--text-color)' }}>Arabic</strong>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Native</span>
              </span>
              <span className="card" style={{ padding: '1rem', flex: 1, minWidth: '120px', textAlign: 'center' }}>
                <strong style={{ display: 'block', color: 'var(--text-color)' }}>English</strong>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Fluent</span>
              </span>
              <span className="card" style={{ padding: '1rem', flex: 1, minWidth: '120px', textAlign: 'center' }}>
                <strong style={{ display: 'block', color: 'var(--text-color)' }}>French</strong>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Professional</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
