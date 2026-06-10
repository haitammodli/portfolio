import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: 'Medical AI Booking Platform',
      tech: 'Spring Boot, Next.js',
      description: 'Engineered an appointment system with an AI triage assistant for preliminary medical guidance.',
      link: 'https://github.com/haitammodli'
    },
    {
      title: 'Microservices Article System',
      tech: 'Java, Docker',
      description: 'Designed a scalable publishing platform using microservices architecture for decoupled service communication.',
      link: 'https://github.com/haitammodli'
    },
    {
      title: 'Delivery App',
      tech: 'Django, Python',
      description: 'Developed a scalable, full-stack delivery application handling order management, logistics, and user interfaces similar to Glovo.',
      link: 'https://github.com/haitammodli'
    },
    {
      title: 'ioc-emsi-bdcc',
      tech: 'Java',
      description: 'Inversion of Control (IoC) academic project for EMSI.',
      link: 'https://github.com/haitammodli/ioc-emsi-bdcc'
    },
    {
      title: 'Students-a',
      tech: 'Java',
      description: 'Student management system repository.',
      link: 'https://github.com/haitammodli/Students-a'
    },
    {
      title: 'hopital',
      tech: 'Java',
      description: 'Hospital management system application.',
      link: 'https://github.com/haitammodli/hopital'
    }
  ];

  return (
    <section id="projects" style={{ backgroundColor: 'var(--bg-color)' }}>
      <div className="container">
        <h2 style={{ marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ color: 'var(--accent-color)', fontSize: '1.5rem' }}>03.</span> Some Things I've Built
        </h2>
        
        <div className="grid grid-3">
          {projects.map((project, index) => (
            <div key={index} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--accent-color)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
                </svg>
                <a href={project.link} target="_blank" rel="noreferrer" aria-label="GitHub Link">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                  </svg>
                </a>
              </div>
              <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>{project.title}</h3>
              <p style={{ flex: 1 }}>{project.description}</p>
              <div style={{ marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '500' }}>
                {project.tech}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
