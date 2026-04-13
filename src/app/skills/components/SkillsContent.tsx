"use client";

import React, { useMemo } from "react";
import ReactECharts from "echarts-for-react";
import { useTheme } from "@/context/ThemeContext";

const skillGroups = [
  {
    name: "Frontend",
    color: "#2563eb",
    colorLight: "#3b82f6",
    skills: [
      "JavaScript (ES6+)",
      "TypeScript",
      "Vue.js",
      "React",
      "HTML5",
      "SCSS / LESS",
      "Ant Design",
      "Apache ECharts",
    ],
  },
  {
    name: "Backend & Database",
    color: "#7c3aed",
    colorLight: "#8b5cf6",
    skills: ["Node.js", "Express.js", "RESTful APIs", "MySQL", "LINQ"],
  },
  {
    name: "Tools & DevOps",
    color: "#0891b2",
    colorLight: "#06b6d4",
    skills: [
      "Git (GitHub, GitLab, Bitbucket)",
      "SourceTree",
      "Jira",
      "Webpack",
      "Vite",
      "Playwright",
    ],
  },
  {
    name: "Practices",
    color: "#16a34a",
    colorLight: "#22c55e",
    skills: ["Agile / Scrum", "OOP", "SOLID", "UX/UI best practices"],
  },
  {
    name: "AI & Environment",
    color: "#ea580c",
    colorLight: "#f97316",
    skills: ["Claude", "ChatGPT", "Gemini", "Windows", "Ubuntu", "MacOS"],
  },
];

function getTreemapOption(isDark: boolean) {
  const textPrimary = isDark ? "#fafafa" : "#0a0a0a";
  const textSecondary = isDark ? "#a3a3a3" : "#737373";
  const borderColor = isDark ? "#0a0a0a" : "#fafafa";

  const data = skillGroups.map((group) => ({
    name: group.name,
    itemStyle: {
      color: isDark ? group.color + "18" : group.color + "0c",
      borderColor: borderColor,
      borderWidth: 3,
    },
    children: group.skills.map((skill) => ({
      name: skill,
      value: 1,
      itemStyle: {
        color: isDark ? group.color + "40" : group.color + "18",
        borderColor: borderColor,
        borderWidth: 2,
        borderRadius: 4,
      },
      label: {
        color: isDark ? group.colorLight : group.color,
      },
    })),
  }));

  return {
    tooltip: { show: false },
    series: [
      {
        type: "treemap",
        data,
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        roam: false,
        nodeClick: false,
        breadcrumb: { show: false },
        levels: [
          {
            itemStyle: {
              borderColor: borderColor,
              borderWidth: 3,
              gapWidth: 3,
            },
            upperLabel: {
              show: true,
              height: 28,
              color: textPrimary,
              fontSize: 12,
              fontWeight: 600,
              fontFamily: "'Inter', sans-serif",
              letterSpacing: 0.5,
              padding: [0, 8],
            },
          },
          {
            itemStyle: {
              borderColor: borderColor,
              borderWidth: 2,
              gapWidth: 2,
            },
            label: {
              show: true,
              fontSize: 11,
              fontWeight: 500,
              fontFamily: "'Inter', sans-serif",
              color: textSecondary,
              formatter: "{b}",
              padding: [4, 6],
            },
            emphasis: {
              itemStyle: { borderColor: borderColor },
              label: { color: textPrimary, fontWeight: 600 },
            },
          },
        ],
      },
    ],
  };
}

export default function SkillsContent() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const option = useMemo(() => getTreemapOption(isDark), [isDark]);

  return (
    <div
      className="page-content"
      style={{
        padding: "40px",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Page Header */}
      <div
        className="fade-in-up"
        style={{ marginBottom: "20px", flexShrink: 0 }}
      >
        <h1
          style={{
            fontSize: "24px",
            fontWeight: 600,
            color: "var(--text-primary)",
            letterSpacing: "-0.02em",
            lineHeight: "32px",
          }}
        >
          Skills
        </h1>
        <p
          style={{
            fontSize: "14px",
            color: "var(--text-secondary)",
            marginTop: "4px",
          }}
        >
          Technologies &amp; tools I work with
        </p>
      </div>

      {/* Scrollable content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          paddingBottom: "20px",
        }}
      >
        {/* Skill Tag Groups — each group on its own row */}
        <div
          className="fade-in-up fade-in-up-1"
          style={{ display: "flex", flexDirection: "column", gap: "8px" }}
        >
          {skillGroups.map((group) => (
            <div
              key={group.name}
              className="skill-group-row"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                background: "var(--bg-card)",
                border: "1px solid var(--border-card)",
                borderRadius: "10px",
                padding: "10px 14px",
                boxShadow: "var(--shadow-card)",
              }}
            >
              <div
                className="skill-group-label"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  flexShrink: 0,
                  minWidth: "150px",
                }}
              >
                <div
                  style={{
                    width: "7px",
                    height: "7px",
                    borderRadius: "50%",
                    background: group.color,
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "var(--text-primary)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {group.name}
                </span>
              </div>
              <div
                className="skill-group-divider"
                style={{
                  width: "1px",
                  alignSelf: "stretch",
                  background: "var(--border-divider)",
                  flexShrink: 0,
                }}
              />
              <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    style={{
                      fontSize: "11px",
                      fontWeight: 500,
                      color: isDark ? group.colorLight : group.color,
                      background: isDark
                        ? group.color + "20"
                        : group.color + "0c",
                      padding: "3px 10px",
                      borderRadius: "5px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Treemap Chart */}
        <div
          className="fade-in-up fade-in-up-2"
          style={{
            flexShrink: 0,
            background: "var(--bg-card)",
            border: "1px solid var(--border-card)",
            borderRadius: "12px",
            boxShadow: "var(--shadow-card)",
            overflow: "hidden",
            padding: "16px 8px 8px",
          }}
        >
          <div
            style={{
              fontSize: "12px",
              fontWeight: 600,
              color: "var(--text-secondary)",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              padding: "0 8px",
              marginBottom: "8px",
            }}
          >
            Skill Map
          </div>
          <ReactECharts
            className="skills-treemap-chart"
            option={option}
            style={{ height: "600px", width: "100%" }}
            opts={{ renderer: "svg" }}
          />
        </div>
      </div>
    </div>
  );
}
