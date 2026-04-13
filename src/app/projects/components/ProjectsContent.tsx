"use client";

import React, { useState } from "react";
import AppImage from "@/components/ui/AppImage";

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  tags: string[];
  category: string[];
  liveUrl: string;
  codeUrl: string;
  details: {
    role: string;
    duration: string;
    team: string;
    overview: string;
    technologies: { name: string; purpose: string }[];
    contributions: string[];
  };
}

const projects: Project[] = [
  {
    id: 1,
    title: "Viettel DMS SaaS",
    description:
      "Enterprise distribution management platform used by 150+ client companies. Built interactive dashboards and data visualization with Vue.js, Apache ECharts and Viettel Maps to monitor sales KPIs in real time.",
    image:
      "https://img.rocket.new/generatedImages/rocket_gen_img_11cc2132a-1771902525376.png",
    imageAlt:
      "Dark modern enterprise SaaS dashboard with data visualization charts and KPI metrics on deep charcoal background",
    tags: ["TypeScript", "Vue.js", "Ant Design", "Apache ECharts"],
    category: ["Vue.js", "TypeScript"],
    liveUrl: "#",
    codeUrl: "https://github.com/toanpq-dev",
    details: {
      role: "Frontend Developer",
      duration: "2023 - Present",
      team: "5 Frontend + 8 Backend",
      overview:
        "Viettel DMS is a large-scale SaaS distribution management system serving 150+ enterprise clients across Vietnam. The platform handles sales route management, inventory tracking, order processing, and real-time KPI monitoring for field sales teams.",
      technologies: [
        { name: "Vue.js 3", purpose: "Core SPA framework with Composition API for complex state management" },
        { name: "TypeScript", purpose: "Type safety across the entire frontend codebase" },
        { name: "Ant Design Vue", purpose: "Enterprise UI component library for forms, tables, and layouts" },
        { name: "Apache ECharts", purpose: "Interactive charts for sales analytics and KPI dashboards" },
        { name: "Viettel Maps", purpose: "Custom map integration for sales route visualization" },
        { name: "Pinia", purpose: "Centralized state management for shared data across modules" },
      ],
      contributions: [
        "Built interactive dashboards with real-time data visualization for sales KPIs, coverage metrics, and route compliance",
        "Developed reusable chart components using Apache ECharts supporting 10+ chart types with dynamic data binding",
        "Integrated Viettel Maps API to display salesperson routes, store locations, and geographic coverage analysis",
        "Implemented complex data tables with server-side pagination, filtering, sorting, and Excel export functionality",
        "Optimized frontend performance by implementing lazy loading, virtual scrolling for large datasets, and bundle splitting",
        "Collaborated with backend team on REST API integration and WebSocket real-time data updates",
      ],
    },
  },
  {
    id: 2,
    title: "Altus Entertainment CRM",
    description:
      "CRM system for a U.S. event entertainment company. Built key frontend modules with Angular & Angular Material, integrated with .NET APIs, and added a custom drag-and-drop flowchart to streamline event scheduling.",
    image:
      "https://img.rocket.new/generatedImages/rocket_gen_img_17ecf8acb-1775462210695.png",
    imageAlt:
      "Clean modern CRM interface with event scheduling calendar and resource management panels on white background",
    tags: ["Angular", "C#", ".NET", "MySQL"],
    category: ["Angular"],
    liveUrl: "#",
    codeUrl: "https://github.com/toanpq-dev",
    details: {
      role: "Frontend Developer",
      duration: "2022 - 2023",
      team: "3 Frontend + 4 Backend",
      overview:
        "A CRM platform built for Altus Entertainment, a U.S.-based event entertainment company. The system manages client relationships, event bookings, talent scheduling, and contract workflows to streamline the full event lifecycle.",
      technologies: [
        { name: "Angular 14", purpose: "Main SPA framework with modular architecture and lazy-loaded routes" },
        { name: "Angular Material", purpose: "UI component library for consistent Material Design interface" },
        { name: "C# / .NET 6", purpose: "Backend API with RESTful endpoints and business logic" },
        { name: "MySQL", purpose: "Relational database for client, event, and contract data" },
        { name: "RxJS", purpose: "Reactive state management and API data stream handling" },
      ],
      contributions: [
        "Built client management module with CRUD operations, advanced search, and contact history tracking",
        "Developed event booking interface with calendar views, conflict detection, and resource allocation",
        "Integrated with .NET REST APIs for data persistence and implemented error handling with retry logic",
        "Created reusable form components with dynamic validation based on event type and client requirements",
        "Implemented role-based access control on the frontend to restrict features based on user permissions",
      ],
    },
  },
  {
    id: 3,
    title: "Sales Performance Dashboard",
    description:
      "Real-time analytics dashboard for distribution managers to monitor sales coverage, route compliance, and KPIs. Replaced manual Excel reporting with live data visualization using Apache ECharts and Mapbox.",
    image:
      "https://img.rocket.new/generatedImages/rocket_gen_img_113678474-1772144088224.png",
    imageAlt:
      "Analytics dashboard with blue charts and geographic map data visualization on dark shadowed background",
    tags: ["Vue.js", "TypeScript", "Apache ECharts", "Mapbox"],
    category: ["Vue.js", "TypeScript"],
    liveUrl: "#",
    codeUrl: "https://github.com/toanpq-dev",
    details: {
      role: "Frontend Developer",
      duration: "2024",
      team: "3 Frontend + 2 Backend",
      overview:
        "A specialized analytics dashboard module within Viettel DMS that provides real-time visibility into sales team performance. Distribution managers use it to monitor route compliance, store visit coverage, and revenue targets across regions.",
      technologies: [
        { name: "Vue.js 3", purpose: "Frontend framework with Composition API for reactive dashboard components" },
        { name: "TypeScript", purpose: "Strict typing for complex analytics data models and API contracts" },
        { name: "Apache ECharts", purpose: "Rich charting library for bar, line, pie, heatmap, and funnel visualizations" },
        { name: "Mapbox GL", purpose: "Geographic data visualization with custom layers for route and coverage mapping" },
        { name: "Day.js", purpose: "Date manipulation for time-range filters and period comparisons" },
      ],
      contributions: [
        "Designed and built a multi-panel dashboard layout with configurable date ranges and region filters",
        "Implemented 8+ chart types with drill-down capabilities, tooltips, and data export to PNG/PDF",
        "Integrated Mapbox GL to render geographic heatmaps showing store visit density and route efficiency",
        "Built comparison views allowing managers to benchmark performance across teams, regions, and time periods",
        "Replaced manual Excel-based reporting, reducing report generation time from hours to real-time",
        "Implemented WebSocket subscriptions for live KPI updates without page refresh",
      ],
    },
  },
  {
    id: 4,
    title: "DMS Dark/Light Mode System",
    description:
      "Led UI/UX improvements by implementing a system-wide dark/light mode and enforcing corporate design guidelines across the Viettel DMS platform, enhancing interface consistency and user satisfaction.",
    image:
      "https://img.rocket.new/generatedImages/rocket_gen_img_1eb5310c1-1768215800288.png",
    imageAlt:
      "Side-by-side comparison of dark and light mode enterprise UI with consistent design system on neutral background",
    tags: ["Vue.js", "TypeScript", "SCSS"],
    category: ["Vue.js", "TypeScript"],
    liveUrl: "#",
    codeUrl: "https://github.com/toanpq-dev",
    details: {
      role: "Frontend Developer & UI Lead",
      duration: "2024",
      team: "2 Frontend",
      overview:
        "A platform-wide theming initiative for Viettel DMS that introduced dark/light mode support and established a unified design system. The project standardized visual components across 20+ modules to align with Viettel's corporate design guidelines.",
      technologies: [
        { name: "Vue.js 3", purpose: "Component framework with scoped styles and dynamic theme binding" },
        { name: "TypeScript", purpose: "Type-safe theme configuration and design token definitions" },
        { name: "SCSS", purpose: "CSS preprocessor for theme variables, mixins, and responsive design tokens" },
        { name: "CSS Custom Properties", purpose: "Runtime theme switching via CSS variables without page reload" },
      ],
      contributions: [
        "Architected a CSS custom property-based theming system supporting seamless dark/light mode switching",
        "Created a comprehensive design token system covering colors, typography, spacing, and shadows",
        "Refactored 20+ existing modules to adopt the new design system, ensuring visual consistency",
        "Built a theme toggle component with system preference detection and localStorage persistence",
        "Documented design guidelines and component usage patterns for the development team",
        "Reduced UI-related bug reports by 35% through consistent component standardization",
      ],
    },
  },
  {
    id: 5,
    title: "E2E Test Automation Suite",
    description:
      "Optimized testing workflow by implementing E2E tests using Playwright, leveraging AI tools (Claude) to generate comprehensive test cases, improving code reliability and reducing manual QA effort.",
    image:
      "https://img.rocket.new/generatedImages/rocket_gen_img_1f87d6b72-1770775388275.png",
    imageAlt:
      "Clean test automation dashboard with passing test results and code coverage metrics on bright white background",
    tags: ["Playwright", "TypeScript", "Node.js"],
    category: ["TypeScript", "Node.js"],
    liveUrl: "#",
    codeUrl: "https://github.com/toanpq-dev",
    details: {
      role: "QA Automation Engineer",
      duration: "2024 - Present",
      team: "2 Frontend + 1 QA",
      overview:
        "An end-to-end test automation initiative for Viettel DMS that replaced manual QA processes with automated Playwright test suites. The project leverages AI-assisted test generation to achieve comprehensive coverage across critical business workflows.",
      technologies: [
        { name: "Playwright", purpose: "Cross-browser E2E testing framework with auto-waiting and tracing" },
        { name: "TypeScript", purpose: "Type-safe test scripts with custom fixtures and page object models" },
        { name: "Node.js", purpose: "Runtime for test execution, reporting, and CI integration scripts" },
        { name: "Claude AI", purpose: "AI-assisted test case generation and edge case identification" },
        { name: "GitHub Actions", purpose: "CI pipeline for automated test runs on pull requests" },
      ],
      contributions: [
        "Set up Playwright test infrastructure with custom fixtures, page object models, and test data factories",
        "Wrote 100+ E2E test cases covering critical user flows: login, order creation, route management, and reporting",
        "Leveraged Claude AI to generate test cases from user stories, identifying edge cases humans commonly miss",
        "Configured parallel test execution across Chromium, Firefox, and WebKit, reducing total run time by 60%",
        "Integrated test suite into CI/CD pipeline with automated reporting and Slack notifications on failures",
        "Reduced manual QA effort by 40% while increasing test coverage from 30% to 75%",
      ],
    },
  },
  {
    id: 6,
    title: "Event Workflow Builder",
    description:
      "Drag-and-drop workflow builder for event management using the Flowy library within an Angular application. Enabled event coordinators to visually build scheduling and talent management workflows.",
    image:
      "https://img.rocket.new/generatedImages/rocket_gen_img_15f4ca308-1772352794591.png",
    imageAlt:
      "Visual workflow builder with drag-and-drop nodes and connecting arrows on clean white application background",
    tags: ["Angular", "Angular Material", "Flowy"],
    category: ["Angular"],
    liveUrl: "#",
    codeUrl: "https://github.com/toanpq-dev",
    details: {
      role: "Frontend Developer",
      duration: "2023",
      team: "2 Frontend + 3 Backend",
      overview:
        "A visual workflow builder module within the Altus Entertainment CRM that allows event coordinators to create and manage event scheduling pipelines through drag-and-drop interfaces. Users can define multi-step workflows for talent booking, approval chains, and event execution.",
      technologies: [
        { name: "Angular 14", purpose: "Application framework with component-based architecture" },
        { name: "Angular Material", purpose: "UI components for toolbar, dialogs, and form controls" },
        { name: "Flowy.js", purpose: "Drag-and-drop flowchart library for visual workflow canvas" },
        { name: "TypeScript", purpose: "Type-safe workflow node definitions and connection rules" },
        { name: "RxJS", purpose: "Event stream handling for drag events and real-time workflow validation" },
      ],
      contributions: [
        "Integrated Flowy.js library into Angular with custom wrapper directives for lifecycle management",
        "Built a node palette with 10+ workflow step types: approval, notification, scheduling, assignment, and conditional",
        "Implemented connection validation rules to prevent invalid workflow topologies",
        "Created a workflow serialization/deserialization system for saving and loading workflow templates",
        "Added undo/redo support using a command pattern with RxJS-based state history",
        "Built a workflow simulation mode that previews execution flow with animated step highlighting",
      ],
    },
  },
];

const filterOptions = ["All", "Vue.js", "TypeScript", "Angular", "Node.js"];

function CloseIcon({ size = 20 }: { size?: number }) {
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
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const { details } = project;

  React.useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-container"
        style={{
          position: "fixed",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px",
          zIndex: 101,
        }}
        onClick={onClose}
      >
        <div
          className="modal-card fade-in-up"
          onClick={(e) => e.stopPropagation()}
          style={{
            width: "100%",
            maxWidth: "720px",
            maxHeight: "85vh",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Modal Header with Image */}
          <div style={{ position: "relative", flexShrink: 0 }}>
            <div
              style={{
                aspectRatio: "16/8",
                overflow: "hidden",
                borderRadius: "12px 12px 0 0",
                background: "var(--bg-tag)",
                position: "relative",
              }}
            >
              <AppImage
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="720px"
                style={{ objectFit: "cover" }}
              />
              <div className="project-card-img-overlay" />
            </div>
            {/* Close Button */}
            <button
              onClick={onClose}
              style={{
                position: "absolute",
                top: "12px",
                right: "12px",
                width: "32px",
                height: "32px",
                borderRadius: "8px",
                background: "rgba(0,0,0,0.5)",
                border: "none",
                color: "#fff",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backdropFilter: "blur(4px)",
              }}
            >
              <CloseIcon size={16} />
            </button>
          </div>

          {/* Modal Body */}
          <div
            style={{
              padding: "24px",
              overflowY: "auto",
              flex: 1,
            }}
          >
            {/* Title & Meta */}
            <div style={{ marginBottom: "20px" }}>
              <h2
                style={{
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "var(--text-primary)",
                  letterSpacing: "-0.02em",
                  lineHeight: "28px",
                  marginBottom: "12px",
                }}
              >
                {project.title}
              </h2>
              <div
                style={{
                  display: "flex",
                  gap: "16px",
                  flexWrap: "wrap",
                }}
              >
                {[
                  { label: "Role", value: details.role },
                  { label: "Duration", value: details.duration },
                  { label: "Team", value: details.team },
                ].map((meta) => (
                  <div key={meta.label} style={{ minWidth: "120px" }}>
                    <div
                      style={{
                        fontSize: "11px",
                        fontWeight: 600,
                        color: "var(--text-muted)",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        marginBottom: "2px",
                      }}
                    >
                      {meta.label}
                    </div>
                    <div
                      style={{
                        fontSize: "13px",
                        color: "var(--text-primary)",
                        fontWeight: 500,
                      }}
                    >
                      {meta.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Overview */}
            <div style={{ marginBottom: "20px" }}>
              <p
                style={{
                  fontSize: "13px",
                  color: "var(--text-secondary)",
                  lineHeight: "21px",
                }}
              >
                {details.overview}
              </p>
            </div>

            {/* Technologies */}
            <div style={{ marginBottom: "20px" }}>
              <h3
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "var(--text-primary)",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  marginBottom: "10px",
                }}
              >
                Tech Stack
              </h3>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                }}
              >
                {details.technologies.map((tech) => (
                  <div
                    key={tech.name}
                    style={{
                      display: "flex",
                      gap: "8px",
                      alignItems: "baseline",
                      fontSize: "13px",
                      lineHeight: "20px",
                    }}
                  >
                    <span
                      className="tech-tag"
                      style={{
                        flexShrink: 0,
                        fontSize: "11px",
                      }}
                    >
                      {tech.name}
                    </span>
                    <span style={{ color: "var(--text-secondary)" }}>
                      {tech.purpose}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contributions */}
            <div style={{ marginBottom: "16px" }}>
              <h3
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "var(--text-primary)",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  marginBottom: "10px",
                }}
              >
                What I Did
              </h3>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: "18px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                }}
              >
                {details.contributions.map((item, i) => (
                  <li
                    key={i}
                    style={{
                      fontSize: "13px",
                      color: "var(--text-secondary)",
                      lineHeight: "20px",
                    }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tags */}
            <div
              style={{
                display: "flex",
                gap: "6px",
                flexWrap: "wrap",
                paddingTop: "12px",
                borderTop: "1px solid var(--border-divider)",
              }}
            >
              {project.tags.map((tag) => (
                <span key={tag} className="tech-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsContent() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category.includes(activeFilter));

  return (
    <div
      className="page-content"
      style={{
        padding: "40px",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        gap: "0",
        overflow: "hidden",
      }}
    >
      {/* Page Header */}
      <div className="fade-in-up" style={{ marginBottom: "20px" }}>
        <h1
          style={{
            fontSize: "24px",
            fontWeight: 600,
            color: "var(--text-primary)",
            letterSpacing: "-0.02em",
            lineHeight: "32px",
          }}
        >
          Projects
        </h1>
        <p
          style={{
            fontSize: "14px",
            color: "var(--text-secondary)",
            marginTop: "4px",
          }}
        >
          Selected work · 2021–2025
        </p>
      </div>

      {/* Filter Chips */}
      <div
        className="fade-in-up fade-in-up-1"
        style={{
          display: "flex",
          gap: "8px",
          marginBottom: "24px",
          flexWrap: "wrap",
        }}
      >
        {filterOptions.map((f) => (
          <button
            key={f}
            className={`filter-chip${activeFilter === f ? " active" : ""}`}
            onClick={() => setActiveFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Projects Grid — 3 col × 2 row */}
      <div
        className="projects-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "16px",
          flex: 1,
          minHeight: 0,
          overflow: "hidden",
        }}
      >
        {filtered.slice(0, 6).map((project, i) => (
          <div
            key={project.id}
            className={`project-card fade-in-up fade-in-up-${Math.min(i + 2, 6)}`}
            style={{ overflow: "hidden", minHeight: 0, cursor: "pointer" }}
            onClick={() => setSelectedProject(project)}
          >
            {/* Thumbnail */}
            <div
              style={{
                borderRadius: "8px",
                overflow: "hidden",
                position: "relative",
                aspectRatio: "16/9",
                background: "var(--bg-tag)",
                flexShrink: 0,
              }}
            >
              <AppImage
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                style={{ objectFit: "cover" }}
              />
              {/* Subtle dimming overlay in dark mode */}
              <div className="project-card-img-overlay" />
            </div>

            {/* Title */}
            <div>
              <h2
                style={{
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "var(--text-primary)",
                  letterSpacing: "-0.01em",
                  lineHeight: "22px",
                  marginBottom: "3px",
                }}
              >
                {project.title}
              </h2>
              <p
                style={{
                  fontSize: "13px",
                  color: "var(--text-secondary)",
                  lineHeight: "19px",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical" as const,
                  overflow: "hidden",
                }}
              >
                {project.description}
              </p>
            </div>

            {/* Tech Tags */}
            <div style={{ display: "flex", gap: "5px", flexWrap: "wrap" }}>
              {project.tags.map((tag) => (
                <span key={tag} className="tech-tag">
                  {tag}
                </span>
              ))}
            </div>

            {/* Bottom Links */}
            <div
              style={{
                display: "flex",
                gap: "12px",
                marginTop: "auto",
                paddingTop: "2px",
              }}
            >
              <a
                href={project.codeUrl}
                onClick={(e) => e.stopPropagation()}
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
        ))}
        {/* Fill empty slots if filtered results < 6 */}
        {filtered.length < 6 &&
          Array.from({ length: 6 - filtered.length }).map((_, i) => (
            <div key={`empty-${i}`} style={{ minHeight: 0 }} />
          ))}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}
