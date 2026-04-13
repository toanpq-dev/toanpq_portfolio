"use client";

import React from "react";
import Link from "next/link";
import AppImage from "@/components/ui/AppImage";
import {
  FolderIcon,
  WrenchScrewdriverIcon,
  BriefcaseIcon,
  ArrowTopRightOnSquareIcon,
  CheckCircleIcon,
  ClockIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";

const stats = [
  {
    label: "Projects",
    value: "2",
    sub: "Shipped to production",
    icon: <FolderIcon width={18} height={18} strokeWidth={1.5} />,
    href: "/projects",
    color: "#2563eb",
    darkColor: "#60a5fa",
    bgVar: "var(--stat-bg-blue)",
  },
  {
    label: "Skills",
    value: "15+",
    sub: "Technologies mastered",
    icon: <WrenchScrewdriverIcon width={18} height={18} strokeWidth={1.5} />,
    href: "/skills",
    color: "#7c3aed",
    darkColor: "#a78bfa",
    bgVar: "var(--stat-bg-purple)",
  },
  {
    label: "Experience",
    value: "3.5+",
    sub: "Years in industry",
    icon: <BriefcaseIcon width={18} height={18} strokeWidth={1.5} />,
    href: "/experience",
    color: "#0891b2",
    darkColor: "#22d3ee",
    bgVar: "var(--stat-bg-cyan)",
  },
  {
    label: "Availability",
    value: "Open",
    sub: "For new roles",
    icon: <CheckCircleIcon width={18} height={18} strokeWidth={1.5} />,
    href: "/contact",
    color: "#16a34a",
    darkColor: "#4ade80",
    bgVar: "var(--stat-bg-green)",
  },
];

const recentActivity = [
  {
    action: "Shipped",
    project: "Viettel DMS SaaS — dark/light mode",
    time: "2023–Present",
    type: "deploy",
  },
  {
    action: "Implemented",
    project: "E2E tests with Playwright + Claude AI",
    time: "Viettel Solutions",
    type: "update",
  },
  {
    action: "Built",
    project: "Interactive dashboards with Apache ECharts",
    time: "Viettel Solutions",
    type: "new",
  },
  {
    action: "Contributed",
    project: "Altus Entertainment CRM (Angular + .NET)",
    time: "Primas Co., Ltd",
    type: "contrib",
  },
];

const featuredProject = {
  title: "Viettel DMS — Distribution Management SaaS",
  description:
    "Enterprise distribution management platform used by 150+ client companies. Built interactive dashboards and data visualization features using Vue.js, Apache ECharts and Viettel Maps to monitor sales KPIs in real time.",
  image:
    "https://img.rocket.new/generatedImages/rocket_gen_img_1fc55b798-1767533845086.png",
  imageAlt:
    "Dark modern enterprise dashboard interface with data visualization charts and KPI metrics on deep charcoal background",
  tags: ["TypeScript", "Vue.js", "Ant Design", "Apache ECharts"],
  href: "/projects",
};

export default function HomeContent() {
  return (
    <div
      className="page-content"
      style={{
        padding: "40px",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        overflow: "hidden",
      }}
    >
      {/* Page Header */}
      <div className="fade-in-up">
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
          }}
        >
          <div>
            <h1
              style={{
                fontSize: "24px",
                fontWeight: 600,
                color: "var(--text-primary)",
                letterSpacing: "-0.02em",
                lineHeight: "32px",
              }}
            >
              Good morning 👋
            </h1>
            <p
              style={{
                fontSize: "14px",
                color: "var(--text-secondary)",
                marginTop: "4px",
              }}
            >
              Here&apos;s what&apos;s happening with your portfolio today.
            </p>
          </div>
          <div className="availability-badge availability-badge-desktop">
            <div className="availability-dot" />
            Available for work
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div
        className="fade-in-up fade-in-up-1 home-stats-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "12px",
        }}
      >
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            style={{ textDecoration: "none" }}
          >
            <div
              className="stat-card"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                cursor: "pointer",
                transition: "box-shadow 0.15s ease, transform 0.15s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  "var(--shadow-hover)";
                (e.currentTarget as HTMLDivElement).style.transform =
                  "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  "var(--shadow-card)";
                (e.currentTarget as HTMLDivElement).style.transform =
                  "translateY(0)";
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "8px",
                    background: stat.bgVar,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: stat.color,
                  }}
                >
                  {stat.icon}
                </div>
                <ArrowTopRightOnSquareIcon
                  width={14}
                  height={14}
                  style={{ color: "var(--text-muted)" }}
                />
              </div>
              <div>
                <div
                  style={{
                    fontSize: "22px",
                    fontWeight: 700,
                    color: "var(--text-primary)",
                    letterSpacing: "-0.02em",
                    lineHeight: "28px",
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontSize: "12px",
                    color: "var(--text-secondary)",
                    marginTop: "2px",
                  }}
                >
                  {stat.sub}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Main Content: Featured + Activity */}
      <div
        className="fade-in-up fade-in-up-2 home-main-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 280px",
          gap: "16px",
          flex: 1,
          minHeight: 0,
        }}
      >
        {/* Featured Project */}
        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border-card)",
            borderRadius: "12px",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <SparklesIcon
                width={15}
                height={15}
                style={{ color: "var(--accent)" }}
                strokeWidth={1.5}
              />
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "var(--text-secondary)",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                Featured Project
              </span>
            </div>
            <Link
              href="/projects"
              style={{
                fontSize: "12px",
                color: "var(--accent)",
                fontWeight: 500,
                textDecoration: "none",
              }}
            >
              View all →
            </Link>
          </div>

          {/* Thumbnail */}
          <div
            style={{
              borderRadius: "8px",
              overflow: "hidden",
              aspectRatio: "16/7",
              position: "relative",
            }}
          >
            <AppImage
              src={featuredProject.image}
              alt={featuredProject.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 600px"
              style={{ objectFit: "cover" }}
            />
          </div>

          <div>
            <h2
              style={{
                fontSize: "15px",
                fontWeight: 600,
                color: "var(--text-primary)",
                letterSpacing: "-0.01em",
                marginBottom: "6px",
              }}
            >
              {featuredProject.title}
            </h2>
            <p
              style={{
                fontSize: "13px",
                color: "var(--text-secondary)",
                lineHeight: "20px",
              }}
            >
              {featuredProject.description}
            </p>
          </div>

          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
            {featuredProject.tags.map((tag) => (
              <span key={tag} className="tech-tag">
                {tag}
              </span>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              gap: "12px",
              marginTop: "auto",
              paddingTop: "4px",
            }}
          >
            <a
              href="https://github.com/toanpq-dev"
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
              Code ↗
            </a>
          </div>
        </div>

        {/* Recent Activity */}
        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border-card)",
            borderRadius: "12px",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            overflow: "hidden",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <ClockIcon
              width={15}
              height={15}
              style={{ color: "var(--text-secondary)" }}
              strokeWidth={1.5}
            />
            <span
              style={{
                fontSize: "12px",
                fontWeight: 600,
                color: "var(--text-secondary)",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              Recent Activity
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {recentActivity.map((item, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                  padding: "10px 0",
                  borderBottom:
                    i < recentActivity.length - 1
                      ? "1px solid var(--border-divider)"
                      : "none",
                }}
              >
                <div
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "var(--accent)",
                    marginTop: "6px",
                    flexShrink: 0,
                  }}
                />

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: "13px",
                      color: "var(--text-primary)",
                      fontWeight: 500,
                      lineHeight: "18px",
                    }}
                  >
                    <span
                      style={{
                        color: "var(--text-secondary)",
                        fontWeight: 400,
                      }}
                    >
                      {item.action}{" "}
                    </span>
                    {item.project}
                  </div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "var(--text-muted)",
                      marginTop: "2px",
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    {item.time}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Contact */}
          <div
            id="contact"
            style={{
              marginTop: "auto",
              padding: "12px",
              background: "var(--bg-app)",
              border: "1px solid var(--border-divider)",
              borderRadius: "8px",
            }}
          >
            <div
              style={{
                fontSize: "12px",
                fontWeight: 600,
                color: "var(--text-primary)",
                marginBottom: "4px",
              }}
            >
              Let&apos;s work together
            </div>
            <div
              style={{
                fontSize: "12px",
                color: "var(--text-secondary)",
                marginBottom: "10px",
              }}
            >
              Available for freelance &amp; full-time roles.
            </div>
            <a
              href="mailto:toanpq.work@outlook.com"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
                fontSize: "12px",
                fontWeight: 600,
                color: "#ffffff",
                background: "var(--accent)",
                padding: "6px 12px",
                borderRadius: "6px",
                textDecoration: "none",
              }}
            >
              Say hello →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
