'use client';

import React from 'react';
import Link from 'next/link';

import {
  DocumentArrowDownIcon,
  MapPinIcon,
  AcademicCapIcon,
  WrenchScrewdriverIcon,
  BriefcaseIcon,
  ArrowTopRightOnSquareIcon,
} from '@heroicons/react/24/outline';

const techHighlights = [
  { label: 'Frontend', items: 'Vue.js, React, TypeScript, Apache ECharts' },
  { label: 'Backend', items: 'Node.js, Express.js, RESTful APIs' },
  { label: 'Tools', items: 'Git, Playwright, Vite, Webpack, Jira' },
];

export default function AboutContent() {
  return (
    <div
      className="page-content"
      style={{
        padding: '40px',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        gap: '0',
        overflow: 'hidden',
      }}
    >
      {/* Page Header */}
      <div className="fade-in-up" style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: '32px' }}>
          About
        </h1>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '4px' }}>
          Background &amp; summary
        </p>
      </div>

      {/* Main Split: 60/40 */}
      <div
        className="fade-in-up fade-in-up-1 about-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 340px',
          gap: '24px',
          flex: 1,
          minHeight: 0,
          overflow: 'hidden',
        }}
      >
        {/* Left: Bio */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', overflow: 'hidden', minHeight: 0 }}>
          {/* Bio Card */}
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-card)',
              borderRadius: '12px',
              padding: '24px',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px' }}>
              <div style={{ flex: 1 }}>
                <h2 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '12px', letterSpacing: '-0.01em' }}>
                  Pham Quoc Toan
                </h2>
                <p style={{ fontSize: '14px', color: 'var(--text-body)', lineHeight: '24px', marginBottom: '14px' }}>
                  Software Engineer with over 3.5 years of experience in web development, specializing in building interactive Vue.js/React applications. Proven ability to deliver high-quality, user-centric features in an Agile team environment.
                </p>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '22px' }}>
                  Contributed to a SaaS platform adopted by 150+ enterprise clients, leveraging TypeScript and modern frontend frameworks to solve complex problems and enhance user experience. Based in Ho Chi Minh City.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border-divider)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <MapPinIcon width={13} height={13} style={{ color: 'var(--text-muted)' }} strokeWidth={1.5} />
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Ho Chi Minh City, Vietnam</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <AcademicCapIcon width={13} height={13} style={{ color: 'var(--text-muted)' }} strokeWidth={1.5} />
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>BSc Software Engineering, HCMUTE · GPA 3.1/4.0</span>
              </div>
              <div className="availability-badge" style={{ marginLeft: 'auto' }}>
                <div className="availability-dot" />
                Open to work
              </div>
            </div>
          </div>

          {/* Tech Highlights */}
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
              Tech Overview
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {techHighlights.map((group) => (
                <div key={group.label} style={{ display: 'flex', gap: '12px', alignItems: 'baseline' }}>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-body)', minWidth: '70px' }}>{group.label}</span>
                  <span style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '20px' }}>{group.items}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Nav to other sections */}
          <div className="about-nav-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <Link href="/skills" style={{ textDecoration: 'none' }}>
              <div
                className="stat-card"
                style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', transition: 'box-shadow 0.15s ease, transform 0.15s ease' }}
              >
                <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--stat-bg-purple)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#7c3aed' }}>
                  <WrenchScrewdriverIcon width={16} height={16} strokeWidth={1.5} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>Skills</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>15+ technologies</div>
                </div>
                <ArrowTopRightOnSquareIcon width={14} height={14} style={{ color: 'var(--text-muted)' }} />
              </div>
            </Link>
            <Link href="/experience" style={{ textDecoration: 'none' }}>
              <div
                className="stat-card"
                style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', transition: 'box-shadow 0.15s ease, transform 0.15s ease' }}
              >
                <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--stat-bg-cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0891b2' }}>
                  <BriefcaseIcon width={16} height={16} strokeWidth={1.5} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>Experience</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>3.5+ years</div>
                </div>
                <ArrowTopRightOnSquareIcon width={14} height={14} style={{ color: 'var(--text-muted)' }} />
              </div>
            </Link>
          </div>
        </div>

        {/* Right: Resume CTA */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            overflow: 'hidden',
            minHeight: 0,
          }}
        >
          {/* Resume CTA card */}
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-card)',
              borderRadius: '12px',
              padding: '18px',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '5px' }}>
              Resume
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '18px', marginBottom: '12px' }}>
              Full CV with references available on request. TOEIC 820. Last updated 2025.
            </p>
            <a
              href="mailto:toanpq.work@outlook.com"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13px',
                fontWeight: 600,
                color: 'var(--btn-primary-text)',
                background: 'var(--btn-primary-bg)',
                padding: '8px 14px',
                borderRadius: '8px',
                textDecoration: 'none',
                border: '1px solid var(--btn-primary-border)',
                width: '100%',
                justifyContent: 'center',
              }}
            >
              <DocumentArrowDownIcon width={15} height={15} strokeWidth={1.5} />
              Request Resume
            </a>

            {/* Quick contact */}
            <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px solid var(--border-divider)' }}>
              <a
                href="mailto:toanpq.work@outlook.com"
                style={{ fontSize: '12px', color: 'var(--accent)', fontWeight: 500, textDecoration: 'none' }}
              >
                toanpq.work@outlook.com →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
