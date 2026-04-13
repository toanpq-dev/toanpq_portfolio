'use client';

import React from 'react';
import { AcademicCapIcon, TrophyIcon } from '@heroicons/react/24/outline';

const experience = [
  {
    role: 'Software Engineer',
    company: 'Viettel Solutions',
    location: 'Ho Chi Minh City, VN',
    period: 'Feb 2023 – Present',
    highlights: [
      'Co-developed an enterprise Distribution Management SaaS platform in a 10-member Agile team, now used by 150+ client companies to digitize distribution operations.',
      'Built interactive dashboards and data visualization features using Vue.js, Apache ECharts and Viettel Maps (Mapbox), enabling distributors and managers to monitor sales KPIs in real time.',
      'Implemented reusable components and composables in TypeScript, improving code maintainability and speeding up new feature development.',
      'Led UI/UX improvements by applying corporate design guidelines, implementing a system-wide dark/light mode, and enforcing UX best practices.',
      'Improved frontend performance and code quality by introducing regular code reviews, refactoring legacy components, and enforcing best practices (linting, strict typing).',
      'Resolved complex frontend issues related to API timeouts and race conditions during the development of a printing module.',
      'Optimized testing workflow by implementing E2E tests using Playwright, leveraging AI tools (Claude) to generate comprehensive test cases.',
    ],
    tags: ['TypeScript', 'Vue.js', 'Apache ECharts', 'Playwright', 'Ant Design'],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Primas Co., Ltd',
    location: 'Ho Chi Minh City, VN',
    period: 'Sep 2021 – May 2022',
    highlights: [
      'Contributed to a web application for a U.S. event management platform using Angular (frontend) and .NET (backend) to streamline event scheduling, talent management, and customer interactions.',
      'Customized UI components with Angular Material and implemented drag-and-drop workflows using the Flowy library.',
      'Worked closely with senior developers in an Agile/Scrum environment, gaining experience across the full software development lifecycle.',
    ],
    tags: ['Angular', 'Angular Material', 'C#', '.NET', 'MySQL'],
  },
];

const education = {
  degree: "Bachelor's Degree in Computer Software Engineering",
  school: 'Ho Chi Minh University of Technology and Education (HCMUTE)',
  period: 'Aug 2018 – Mar 2023',
  gpa: '~3.1/4.0',
};

const certifications = [
  { name: 'TOEIC Certificate', score: '820', period: 'Aug 2022 – Aug 2024' },
];

export default function ExperienceContent() {
  return (
    <div
      className="page-content"
      style={{
        padding: '40px',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Page Header */}
      <div className="fade-in-up" style={{ marginBottom: '24px', flexShrink: 0 }}>
        <h1 style={{ fontSize: '24px', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: '32px' }}>
          Experience
        </h1>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '4px' }}>
          Work history, education &amp; certifications
        </p>
      </div>

      {/* Single scroll container for everything */}
      <div
        className="fade-in-up fade-in-up-1"
        style={{
          flex: 1,
          minHeight: 0,
          overflow: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
          paddingBottom: '20px',
        }}
      >
        {/* Work Experience Section */}
        <div>
          <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '12px' }}>
            Work Experience
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {experience.map((exp, i) => (
              <div
                key={i}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-card)',
                  borderRadius: '10px',
                  padding: '20px',
                  display: 'flex',
                  gap: '14px',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <div className="timeline-dot" style={{ marginTop: '4px', flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="exp-header-row" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px', marginBottom: '12px' }}>
                    <div>
                      <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)', lineHeight: '22px' }}>{exp.role}</div>
                      <div style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '18px' }}>{exp.company} · {exp.location}</div>
                    </div>
                    <span
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: '11px',
                        color: 'var(--text-muted)',
                        whiteSpace: 'nowrap',
                        flexShrink: 0,
                        marginTop: '2px',
                      }}
                    >
                      {exp.period}
                    </span>
                  </div>

                  <ul style={{ margin: '0 0 14px 0', padding: '0 0 0 16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {exp.highlights.map((h, j) => (
                      <li key={j} style={{ fontSize: '13px', color: 'var(--text-body)', lineHeight: '20px' }}>
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                    {exp.tags.map((tag) => (
                      <span key={tag} className="tech-tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Certifications row */}
        <div className="exp-edu-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          {/* Education */}
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-card)',
              borderRadius: '12px',
              padding: '20px',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <AcademicCapIcon width={16} height={16} style={{ color: 'var(--text-secondary)' }} strokeWidth={1.5} />
              <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                Education
              </span>
            </div>
            <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', lineHeight: '20px', marginBottom: '4px' }}>
              {education.degree}
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-body)', lineHeight: '18px', marginBottom: '4px' }}>
              {education.school}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px', paddingTop: '10px', borderTop: '1px solid var(--border-divider)' }}>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: 'var(--text-muted)' }}>
                {education.period}
              </span>
              <span style={{ fontSize: '12px', color: 'var(--accent)', fontWeight: 600 }}>
                GPA: {education.gpa}
              </span>
            </div>
          </div>

          {/* Certifications */}
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-card)',
              borderRadius: '12px',
              padding: '20px',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <TrophyIcon width={16} height={16} style={{ color: 'var(--text-secondary)' }} strokeWidth={1.5} />
              <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                Certifications
              </span>
            </div>
            {certifications.map((cert, i) => (
              <div key={i}>
                <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', lineHeight: '20px', marginBottom: '4px' }}>
                  {cert.name}
                </div>
                <div style={{ fontSize: '13px', color: 'var(--text-body)', lineHeight: '18px' }}>
                  Score: {cert.score}
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', marginTop: '10px', paddingTop: '10px', borderTop: '1px solid var(--border-divider)' }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: 'var(--text-muted)' }}>
                    {cert.period}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
