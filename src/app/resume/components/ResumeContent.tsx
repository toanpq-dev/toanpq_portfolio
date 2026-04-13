'use client';

import React from 'react';
import {
  MapPinIcon,
  EnvelopeIcon,
  PhoneIcon,
  AcademicCapIcon,
  TrophyIcon,
} from '@heroicons/react/24/outline';

function LinkedinIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

const contactInfo = [
  { icon: <MapPinIcon width={14} height={14} strokeWidth={1.5} />, text: 'Ho Chi Minh City, Viet Nam' },
  { icon: <EnvelopeIcon width={14} height={14} strokeWidth={1.5} />, text: 'toanpq.work@outlook.com', href: 'mailto:toanpq.work@outlook.com' },
  { icon: <PhoneIcon width={14} height={14} strokeWidth={1.5} />, text: '0935 824 964', href: 'tel:+84935824964' },
  { icon: <LinkedinIcon size={14} />, text: 'linkedin.com/in/phamquoctoan-dev', href: 'https://linkedin.com/in/phamquoctoan-dev' },
  { icon: <GithubIcon size={14} />, text: 'github.com/toanpq-dev', href: 'https://github.com/toanpq-dev' },
];

const technologies = [
  { label: 'Frontend', items: 'JavaScript (ES6+), TypeScript, HTML5, SCSS/LESS, Vue.js, React, Ant Design, Apache ECharts' },
  { label: 'Backend', items: 'RESTful APIs, Node.js, Express.js (intermediate)' },
  { label: 'Database', items: 'Experienced with SQL databases (MySQL), ORM/Query (LINQ)' },
  { label: 'Tools', items: 'Git (GitHub, GitLab, Bitbucket), Jira, SourceTree, Webpack, Vite, AI-assisted tools (Claude, ChatGPT, Gemini)' },
  { label: 'Others', items: 'Agile/Scrum, OOP, SOLID, UX/UI best practices' },
  { label: 'Environment', items: 'Familiar with Windows/Unix-based OS (Ubuntu, MacOS)' },
];

const experience = [
  {
    role: 'Software Engineer',
    company: 'Viettel Solutions',
    location: 'Ho Chi Minh City',
    period: 'Feb 2023 – Present',
    highlights: [
      'Co-developed an enterprise Distribution Management SaaS platform in a 10-member Agile team, now used by 150+ client companies to digitize distribution operations.',
      'Built interactive dashboards and data visualization features using Vue.js, Apache ECharts and Viettel Maps (Mapbox), enabling real-time sales KPI monitoring.',
      'Implemented reusable components and composables in TypeScript, improving code maintainability and speeding up new feature development.',
      'Led UI/UX improvements by implementing a system-wide dark/light mode and enforcing corporate design guidelines.',
      'Improved frontend performance by introducing regular code reviews, refactoring legacy components, and enforcing best practices (linting, strict typing).',
      'Resolved complex frontend issues related to API timeouts and race conditions in a printing module. Implemented robust Blob vs. JSON response handling.',
      'Optimized testing with E2E tests using Playwright, leveraging AI tools (Claude) to generate comprehensive test cases.',
    ],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Primas Co., Ltd',
    location: 'Ho Chi Minh City',
    period: 'Sep 2021 – May 2022',
    highlights: [
      'Contributed to a web application for a U.S. event management platform using Angular (frontend) and .NET (backend).',
      'Customized UI components with Angular Material and implemented drag-and-drop workflows using the Flowy library.',
      'Worked closely with senior developers in an Agile/Scrum environment across the full software development lifecycle.',
    ],
  },
];

const projects = [
  {
    name: 'Viettel DMS SaaS',
    description: 'Enterprise distribution management platform. Contributed to the frontend using Vue.js, TypeScript, Ant Design, Apache ECharts to build data-rich dashboards and management pages.',
    tools: 'TypeScript, Vue.js, Ant Design, Apache ECharts',
  },
  {
    name: 'Altus Entertainment CRM',
    description: 'CRM system for a U.S. event entertainment company. Built key frontend modules using Angular & Angular Material, integrated with .NET APIs, and added a custom drag-and-drop flowchart (Flowy).',
    tools: 'C#, .NET, MySQL, LINQ, WordPress',
  },
];

export default function ResumeContent() {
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
          Resume
        </h1>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '4px' }}>
          Full curriculum vitae
        </p>
      </div>

      {/* Resume Content - single scroll */}
      <div
        className="fade-in-up fade-in-up-1"
        style={{
          flex: 1,
          minHeight: 0,
          overflow: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          paddingBottom: '20px',
        }}
      >
        {/* Header Card - Name + Contact */}
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-card)',
            borderRadius: '12px',
            padding: '24px',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <h2 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '12px', letterSpacing: '-0.02em' }}>
            Pham Quoc Toan
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 20px' }}>
            {contactInfo.map((item) => {
              const content = (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: item.href ? 'var(--accent)' : 'var(--text-body)' }}>
                  <span style={{ color: 'var(--text-muted)', display: 'flex' }}>{item.icon}</span>
                  {item.text}
                </span>
              );
              return item.href ? (
                <a key={item.text} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined} style={{ textDecoration: 'none' }}>
                  {content}
                </a>
              ) : (
                <span key={item.text}>{content}</span>
              );
            })}
          </div>
        </div>

        {/* Summary */}
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-card)',
            borderRadius: '12px',
            padding: '20px',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '10px' }}>
            Summary
          </div>
          <p style={{ fontSize: '13px', color: 'var(--text-body)', lineHeight: '22px' }}>
            Software Engineer with over 3.5 years of experience in web development, specializing in building interactive Vue.js/React applications. Proven ability to deliver high-quality, user-centric features in an Agile team environment. Contributed to a SaaS platform adopted by 150+ enterprise clients, leveraging TypeScript and modern frontend frameworks to solve complex problems and enhance user experience.
          </p>
        </div>

        {/* Technologies */}
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-card)',
            borderRadius: '12px',
            padding: '20px',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '12px' }}>
            Technologies
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {technologies.map((tech) => (
              <div key={tech.label} style={{ display: 'flex', gap: '12px', alignItems: 'baseline' }}>
                <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-primary)', minWidth: '90px', flexShrink: 0 }}>
                  {tech.label}
                </span>
                <span style={{ fontSize: '13px', color: 'var(--text-body)', lineHeight: '20px' }}>
                  {tech.items}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-card)',
            borderRadius: '12px',
            padding: '20px',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '14px' }}>
            Experience
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {experience.map((exp, i) => (
              <div key={i}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px', marginBottom: '10px' }}>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', lineHeight: '20px' }}>
                      {exp.role}
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--text-body)', lineHeight: '18px' }}>
                      {exp.company} – {exp.location}
                    </div>
                  </div>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: 'var(--text-muted)', whiteSpace: 'nowrap', flexShrink: 0 }}>
                    {exp.period}
                  </span>
                </div>
                <ul style={{ margin: 0, padding: '0 0 0 16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {exp.highlights.map((h, j) => (
                    <li key={j} style={{ fontSize: '13px', color: 'var(--text-body)', lineHeight: '20px' }}>
                      {h}
                    </li>
                  ))}
                </ul>
                {i < experience.length - 1 && (
                  <div style={{ height: '1px', background: 'var(--border-divider)', marginTop: '20px' }} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Projects */}
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-card)',
            borderRadius: '12px',
            padding: '20px',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '14px' }}>
            Projects
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {projects.map((project, i) => (
              <div key={i}>
                <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', lineHeight: '20px', marginBottom: '4px' }}>
                  {project.name}
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-body)', lineHeight: '20px', marginBottom: '6px' }}>
                  {project.description}
                </p>
                <div style={{ fontSize: '12px', color: 'var(--text-body)' }}>
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Tools: </span>
                  {project.tools}
                </div>
                {i < projects.length - 1 && (
                  <div style={{ height: '1px', background: 'var(--border-divider)', marginTop: '16px' }} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Education & Certifications */}
        <div className="resume-edu-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-card)',
              borderRadius: '12px',
              padding: '20px',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <AcademicCapIcon width={16} height={16} style={{ color: 'var(--text-secondary)' }} strokeWidth={1.5} />
              <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                Education
              </span>
            </div>
            <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', lineHeight: '20px', marginBottom: '4px' }}>
              Bachelor&apos;s Degree in Computer Software Engineering
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-body)', lineHeight: '18px' }}>
              Ho Chi Minh University of Technology and Education
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px', paddingTop: '10px', borderTop: '1px solid var(--border-divider)' }}>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: 'var(--text-muted)' }}>
                Aug 2018 – Mar 2023
              </span>
              <span style={{ fontSize: '12px', color: 'var(--accent)', fontWeight: 600 }}>
                GPA: ~3.1/4.0
              </span>
            </div>
          </div>

          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-card)',
              borderRadius: '12px',
              padding: '20px',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <TrophyIcon width={16} height={16} style={{ color: 'var(--text-secondary)' }} strokeWidth={1.5} />
              <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                Certifications
              </span>
            </div>
            <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', lineHeight: '20px', marginBottom: '4px' }}>
              TOEIC Certificate - 820
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-body)', lineHeight: '18px' }}>
              English proficiency certification
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', marginTop: '10px', paddingTop: '10px', borderTop: '1px solid var(--border-divider)' }}>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: 'var(--text-muted)' }}>
                Aug 2022 – Aug 2024
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
