"use client";

import { ResumeData, SkillItem } from "@/lib/types";
import { SKILL_LEVELS } from "@/lib/defaults";

interface Props {
  data: ResumeData;
  scale?: number;
}

export default function ModernTemplate({ data, scale = 1 }: Props) {
  const { personalInfo: pi, summary, experience, education, skills, projects, certifications, languages } = data;

  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, SkillItem[]>);

  return (
    <div
      style={{
        transform: `scale(${scale})`,
        transformOrigin: "top left",
        width: scale !== 1 ? `${100 / scale}%` : "100%",
        fontFamily: "'Inter', sans-serif",
        backgroundColor: "#fff",
        color: "#1e293b",
        fontSize: "10px",
      }}
    >
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)", padding: "32px 40px", color: "white" }}>
        <h1 style={{ fontSize: "28px", fontWeight: 700, margin: 0, letterSpacing: "-0.5px" }}>
          {pi.firstName || "First"} {pi.lastName || "Last"}
        </h1>
        {pi.jobTitle && (
          <p style={{ fontSize: "14px", marginTop: "4px", marginBottom: "12px", opacity: 0.9, fontWeight: 500 }}>{pi.jobTitle}</p>
        )}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "12px", fontSize: "10px", opacity: 0.9 }}>
          {pi.email && <span>✉ {pi.email}</span>}
          {pi.phone && <span>📞 {pi.phone}</span>}
          {pi.location && <span>📍 {pi.location}</span>}
          {pi.linkedin && <span>🔗 {pi.linkedin}</span>}
          {pi.github && <span>💻 {pi.github}</span>}
          {pi.website && <span>🌐 {pi.website}</span>}
        </div>
      </div>

      <div style={{ padding: "24px 40px", display: "flex", gap: "32px" }}>
        {/* Main Column */}
        <div style={{ flex: 2 }}>
          {summary && (
            <Section title="Summary" color="#6366f1">
              <p style={{ margin: 0, lineHeight: 1.6, fontSize: "10.5px", color: "#374151" }}>{summary}</p>
            </Section>
          )}

          {experience.length > 0 && (
            <Section title="Experience" color="#6366f1">
              {experience.map((exp, i) => (
                <div key={exp.id} style={{ marginBottom: i < experience.length - 1 ? "16px" : 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <p style={{ margin: 0, fontWeight: 700, fontSize: "11px", color: "#1e293b" }}>{exp.position}</p>
                      <p style={{ margin: "2px 0 0", fontSize: "10px", color: "#6366f1", fontWeight: 600 }}>{exp.company}{exp.location ? ` · ${exp.location}` : ""}</p>
                    </div>
                    <p style={{ margin: 0, fontSize: "9.5px", color: "#6b7280", whiteSpace: "nowrap", flexShrink: 0 }}>
                      {exp.startDate} – {exp.current ? "Present" : exp.endDate}
                    </p>
                  </div>
                  {exp.description && (
                    <div style={{ marginTop: "6px" }}>
                      {exp.description.split("\n").filter(Boolean).map((line, li) => (
                        <p key={li} style={{ margin: "2px 0", fontSize: "10px", color: "#374151", lineHeight: 1.5 }}>
                          {line.startsWith("•") ? line : `• ${line}`}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </Section>
          )}

          {projects.length > 0 && (
            <Section title="Projects" color="#6366f1">
              {projects.map((proj, i) => (
                <div key={proj.id} style={{ marginBottom: i < projects.length - 1 ? "12px" : 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <p style={{ margin: 0, fontWeight: 700, fontSize: "11px" }}>{proj.name}</p>
                    {proj.url && <span style={{ fontSize: "9px", color: "#6366f1" }}>{proj.url}</span>}
                  </div>
                  {proj.technologies && <p style={{ margin: "2px 0", fontSize: "9.5px", color: "#6366f1", fontWeight: 500 }}>{proj.technologies}</p>}
                  {proj.description && <p style={{ margin: "4px 0 0", fontSize: "10px", color: "#374151", lineHeight: 1.5 }}>{proj.description}</p>}
                </div>
              ))}
            </Section>
          )}
        </div>

        {/* Side Column */}
        <div style={{ flex: 1 }}>
          {education.length > 0 && (
            <Section title="Education" color="#6366f1">
              {education.map((edu) => (
                <div key={edu.id} style={{ marginBottom: "10px" }}>
                  <p style={{ margin: 0, fontWeight: 700, fontSize: "10.5px" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</p>
                  <p style={{ margin: "2px 0", fontSize: "10px", color: "#6366f1", fontWeight: 500 }}>{edu.institution}</p>
                  <p style={{ margin: "2px 0", fontSize: "9.5px", color: "#6b7280" }}>
                    {edu.startDate} – {edu.current ? "Present" : edu.endDate}
                  </p>
                  {edu.gpa && <p style={{ margin: "2px 0", fontSize: "9.5px", color: "#6b7280" }}>GPA: {edu.gpa}</p>}
                </div>
              ))}
            </Section>
          )}

          {Object.keys(groupedSkills).length > 0 && (
            <Section title="Skills" color="#6366f1">
              {Object.entries(groupedSkills).map(([category, catSkills]) => (
                <div key={category} style={{ marginBottom: "8px" }}>
                  <p style={{ margin: "0 0 4px", fontSize: "9.5px", fontWeight: 700, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.5px" }}>{category}</p>
                  {catSkills.map((skill) => (
                    <div key={skill.id} style={{ marginBottom: "3px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span style={{ fontSize: "10px" }}>{skill.name}</span>
                        <span style={{ fontSize: "9px", color: "#6b7280" }}>{SKILL_LEVELS[skill.level - 1]}</span>
                      </div>
                      <div style={{ height: "3px", background: "#e5e7eb", borderRadius: "2px", marginTop: "2px" }}>
                        <div style={{ height: "100%", width: `${(skill.level / 5) * 100}%`, background: "linear-gradient(90deg, #6366f1, #8b5cf6)", borderRadius: "2px" }} />
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </Section>
          )}

          {certifications.length > 0 && (
            <Section title="Certifications" color="#6366f1">
              {certifications.map((cert) => (
                <div key={cert.id} style={{ marginBottom: "8px" }}>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: "10px" }}>{cert.name}</p>
                  <p style={{ margin: "2px 0", fontSize: "9.5px", color: "#6b7280" }}>{cert.issuer} · {cert.date}</p>
                </div>
              ))}
            </Section>
          )}

          {languages.length > 0 && (
            <Section title="Languages" color="#6366f1">
              {languages.map((lang) => (
                <div key={lang.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                  <span style={{ fontSize: "10px" }}>{lang.name}</span>
                  <span style={{ fontSize: "9.5px", color: "#6b7280" }}>{lang.proficiency}</span>
                </div>
              ))}
            </Section>
          )}
        </div>
      </div>
    </div>
  );
}

function Section({ title, color, children }: { title: string; color: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
        <h2 style={{ margin: 0, fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color }}>{title}</h2>
        <div style={{ flex: 1, height: "1px", background: `${color}33` }} />
      </div>
      {children}
    </div>
  );
}
