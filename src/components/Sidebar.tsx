"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AppLogo from "@/components/ui/AppLogo";
import {
  HomeIcon,
  UserIcon,
  FolderIcon,
  WrenchScrewdriverIcon,
  BriefcaseIcon,
  EnvelopeIcon,
  DocumentArrowDownIcon,
} from "@heroicons/react/24/outline";
import { useTheme } from "@/context/ThemeContext";

// ChevronsUpDown isn't in heroicons by default, use a custom SVG instead
function ChevronsUpDown({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 9l4-4 4 4" />
      <path d="M16 15l-4 4-4-4" />
    </svg>
  );
}

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function TwitterIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  );
}

function DribbbleIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
    </svg>
  );
}

function SunIcon({ size = 12 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function MoonIcon({ size = 12 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

const navGroups: NavGroup[] = [
  {
    label: "MAIN",
    items: [
      {
        label: "Home",
        href: "/homepage",
        icon: <HomeIcon width={18} height={18} strokeWidth={1.5} />,
      },
      {
        label: "About",
        href: "/about",
        icon: <UserIcon width={18} height={18} strokeWidth={1.5} />,
      },
    ],
  },
  {
    label: "WORK",
    items: [
      {
        label: "Projects",
        href: "/projects",
        icon: <FolderIcon width={18} height={18} strokeWidth={1.5} />,
      },
      {
        label: "Skills",
        href: "/skills",
        icon: (
          <WrenchScrewdriverIcon width={18} height={18} strokeWidth={1.5} />
        ),
      },
      {
        label: "Experience",
        href: "/experience",
        icon: <BriefcaseIcon width={18} height={18} strokeWidth={1.5} />,
      },
    ],
  },
  {
    label: "CONNECT",
    items: [
      {
        label: "Contact",
        href: "/contact",
        icon: <EnvelopeIcon width={18} height={18} strokeWidth={1.5} />,
      },
      {
        label: "Resume",
        href: "/resume",
        icon: (
          <DocumentArrowDownIcon width={18} height={18} strokeWidth={1.5} />
        ),
      },
    ],
  },
];

export default function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  const isActive = (href: string) => {
    if (href === "#") return false;
    return pathname === href;
  };

  return (
    <aside className="sidebar">

      {/* Brand Row */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "8px",
            background: "#2563eb",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        </div>
        <span
          style={{
            fontSize: "15px",
            fontWeight: 600,
            color: "var(--text-primary)",
            letterSpacing: "-0.01em",
          }}
        >
          DevFolio
        </span>
      </div>

      {/* 24px gap */}
      <div style={{ height: "24px" }} />

      {/* Profile Card */}
      <div
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border-divider)",
          borderRadius: "10px",
          padding: "12px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          cursor: "default",
        }}
      >
        {/* Avatar */}
        <div
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            fontSize: "14px",
            fontWeight: 600,
            color: "#2563eb",
            overflow: "hidden",
          }}
        >
          <AppLogo size={36} />
        </div>
        {/* Name & Role */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontSize: "14px",
              fontWeight: 600,
              color: "var(--text-primary)",
              lineHeight: "18px",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            Pham Quoc Toan
          </div>
          <div
            style={{
              fontSize: "12px",
              color: "var(--text-secondary)",
              lineHeight: "16px",
            }}
          >
            Software Engineer
          </div>
        </div>
        {/* Chevron */}
        <div style={{ color: "var(--text-muted)", flexShrink: 0 }}>
          <ChevronsUpDown size={14} />
        </div>
      </div>

      {/* 24px gap */}
      <div style={{ height: "24px" }} />

      {/* Nav Groups */}
      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          flex: 1,
        }}
      >
        {navGroups.map((group) => (
          <div key={group.label}>
            <div className="nav-group-label">{group.label}</div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "2px" }}
            >
              {group.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-item${isActive(item.href) ? " active" : ""}`}
                  onClick={onNavigate}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Section */}
      <div>
        {/* Divider */}
        <div
          style={{
            height: "1px",
            background: "var(--border-divider)",
            margin: "16px 0",
          }}
        />

        {/* Status Card */}
        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border-divider)",
            borderRadius: "10px",
            padding: "12px",
            marginBottom: "12px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "8px",
            }}
          >
            <span
              style={{
                fontSize: "12px",
                fontWeight: 600,
                color: "var(--text-primary)",
              }}
            >
              Projects
            </span>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "11px",
                color: "var(--text-secondary)",
              }}
            >
              4/10
            </span>
          </div>
          <div className="progress-bar-track" style={{ marginBottom: "8px" }}>
            <div className="progress-bar-fill" style={{ width: "40%" }} />
          </div>
          <Link
            href="/projects"
            style={{
              fontSize: "12px",
              color: "var(--accent)",
              fontWeight: 500,
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "3px",
            }}
          >
            View All →
          </Link>
        </div>

        {/* Social Icons + Theme Toggle */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 2px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
            <a
              href="https://github.com/toanpq-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              title="GitHub"
            >
              <GithubIcon size={16} />
            </a>
            <a
              href="https://linkedin.com/in/phamquoctoan-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              title="LinkedIn"
            >
              <LinkedinIcon size={16} />
            </a>
            <a
              href="mailto:toanpq.work@outlook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              title="Email"
            >
              <TwitterIcon size={16} />
            </a>
            <a
              href="https://linkedin.com/in/phamquoctoan-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              title="Portfolio"
            >
              <DribbbleIcon size={16} />
            </a>
          </div>

          {/* Theme Toggle */}
          <label
            className="theme-toggle"
            title={
              theme === "light" ? "Switch to dark mode" : "Switch to light mode"
            }
          >
            <input
              type="checkbox"
              checked={theme === "dark"}
              onChange={toggleTheme}
              aria-label="Toggle dark mode"
            />
            <span className="theme-toggle-track" />
            <span className="theme-toggle-thumb" />
            <span className="theme-toggle-icon-sun">
              <SunIcon size={12} />
            </span>
            <span className="theme-toggle-icon-moon">
              <MoonIcon size={12} />
            </span>
          </label>
        </div>
      </div>
    </aside>
  );
}
