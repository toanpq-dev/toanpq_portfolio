'use client';

import React from 'react';
import {
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
} from '@heroicons/react/24/outline';

function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const contactInfo = [
  {
    icon: <EnvelopeIcon width={18} height={18} strokeWidth={1.5} />,
    label: 'Email',
    value: 'toanpq.work@outlook.com',
    href: 'mailto:toanpq.work@outlook.com',
    color: '#2563eb',
    bgVar: 'var(--stat-bg-blue)',
  },
  {
    icon: <PhoneIcon width={18} height={18} strokeWidth={1.5} />,
    label: 'Phone',
    value: '0935 824 964',
    href: 'tel:+84935824964',
    color: '#16a34a',
    bgVar: 'var(--stat-bg-green)',
  },
  {
    icon: <MapPinIcon width={18} height={18} strokeWidth={1.5} />,
    label: 'Location',
    value: 'Ho Chi Minh City, Vietnam',
    href: null,
    color: '#0891b2',
    bgVar: 'var(--stat-bg-cyan)',
  },
];

const socialLinks = [
  {
    icon: <LinkedinIcon size={18} />,
    label: 'LinkedIn',
    value: 'linkedin.com/in/phamquoctoan-dev',
    href: 'https://linkedin.com/in/phamquoctoan-dev',
    color: '#0077b5',
  },
  {
    icon: <GithubIcon size={18} />,
    label: 'GitHub',
    value: 'github.com/toanpq-dev',
    href: 'https://github.com/toanpq-dev',
    color: 'var(--text-primary)',
  },
];

export default function ContactContent() {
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
          Contact
        </h1>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '4px' }}>
          Get in touch — I&apos;m open to new opportunities
        </p>
      </div>

      {/* Main Layout */}
      <div
        className="fade-in-up fade-in-up-1 contact-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '24px',
          flex: 1,
          minHeight: 0,
          overflow: 'hidden',
        }}
      >
        {/* Left: Contact Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Contact Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {contactInfo.map((item) => {
              const Wrapper = item.href ? 'a' : 'div';
              return (
                <Wrapper
                  key={item.label}
                  {...(item.href ? { href: item.href, target: item.href.startsWith('http') ? '_blank' : undefined, rel: item.href.startsWith('http') ? 'noopener noreferrer' : undefined } : {})}
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-card)',
                    borderRadius: '10px',
                    padding: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    boxShadow: 'var(--shadow-card)',
                    textDecoration: 'none',
                    cursor: item.href ? 'pointer' : 'default',
                    transition: 'box-shadow 0.15s ease, transform 0.15s ease',
                  }}
                >
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      background: item.bgVar,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: item.color,
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '2px' }}>
                      {item.label}
                    </div>
                    <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)' }}>
                      {item.value}
                    </div>
                  </div>
                </Wrapper>
              );
            })}
          </div>

          {/* Social Links */}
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
              Social Profiles
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    background: 'var(--bg-app)',
                    border: '1px solid var(--border-divider)',
                    textDecoration: 'none',
                    transition: 'box-shadow 0.15s ease',
                    color: link.color,
                  }}
                >
                  {link.icon}
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>{link.label}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{link.value}</div>
                  </div>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right: CTA + Availability */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Main CTA Card */}
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-card)',
              borderRadius: '12px',
              padding: '28px',
              boxShadow: 'var(--shadow-card)',
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <div style={{ fontSize: '20px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '10px', letterSpacing: '-0.01em' }}>
              Let&apos;s work together
            </div>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '22px', marginBottom: '20px' }}>
              I&apos;m currently available for freelance projects and full-time opportunities. With 3.5+ years of experience building enterprise SaaS applications, I bring expertise in Vue.js, React, TypeScript and modern frontend development.
            </p>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '20px', marginBottom: '24px' }}>
              Whether you need help building interactive dashboards, improving UI/UX, or implementing robust frontend architectures — feel free to reach out.
            </p>
            <a
              href="mailto:toanpq.work@outlook.com"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                fontSize: '14px',
                fontWeight: 600,
                color: '#ffffff',
                background: 'var(--accent)',
                padding: '10px 20px',
                borderRadius: '8px',
                textDecoration: 'none',
                width: '100%',
              }}
            >
              <EnvelopeIcon width={16} height={16} strokeWidth={1.5} />
              Say hello →
            </a>
          </div>

          {/* Availability Status */}
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-card)',
              borderRadius: '12px',
              padding: '20px',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <div className="availability-dot" />
              <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>
                Available for work
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {[
                { label: 'Status', value: 'Open to opportunities' },
                { label: 'Preferred', value: 'Full-time / Freelance' },
                { label: 'Location', value: 'Ho Chi Minh City (On-site / Remote)' },
                { label: 'Response time', value: 'Within 24 hours' },
              ].map((item) => (
                <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 0' }}>
                  <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{item.label}</span>
                  <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-primary)' }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
