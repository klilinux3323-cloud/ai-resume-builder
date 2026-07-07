"use client";

import { ResumeData } from "@/lib/types";
import { SKILL_LEVELS } from "@/lib/defaults";

interface Props {
  data: ResumeData;
  scale?: number;
}

export default function ClassicTemplate({ data, scale = 1 }: Props) {
  const { personalInfo: pi, summary, experience, education, skills, projects, certifications, languages } = data;

  return (
    <div
      style={{
        transform: `scale(${scale})`,
        transformOrigin: "top left",
        width: scale !== 1 ? `${100 / scale}%` : "100%",
        fontFamily: "'Georgia', serif",
        backgroundColor: "#fff",
        color: "#1e293b",
        fontSize: "10px",
        padding: "40px",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", borderBottom: "2px solid #1e293b", paddingBottom: "16px", marginBottom: "20px" }}>
        <h1 style={{ fontSize: "26px", fontWeight: 700, margin: 0, letterSpacing: "2px", textTransform: "uppercase" }}>
          {pi.firstName || "First"} {pi.lastName || "Last"}
        </h1>
        {pi.jobTitle && (
          <p style={{ fontSize: "12px", color: "#475569", margin: "4px 0 8px", fontStyle: "italic" }}>{pi.jobTitle}</p>
        )}
        <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "16px", fontSize: "10px", color: "#475569" }}>
          {pi.email && <span>{pi.email}</span>}
          {pi.phone && <span>{pi.phone}</span>}
          {pi.location && <span>{pi.location}</span>}
          {pi.linkedin && <span>{pi.linkedin}</span>}
          {pi.github && <span>{pi.github}</span>}
          {pi.website && <span>{pi.website}</span>}
        </div>
      </div>

      {summary && (
        <ClassicSection title="Professional Summary">
          <p style={{ margin: 0, lineHeight: 1.7, fontSize: "10.5px", textAlign: "justify" }}>{summary}</p>
        </ClassicSection>
      )}

      {experience.length > 0 && (
        <ClassicSection title="Work Experience">
          {experience.map((exp, i) => (
            <div key={exp.id} style={{ marginBottom: i < experience.length - 1 ? "16px" : 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div>
                  <p style={{ margin: 0, fontWeight: 700, fontSize: "11px" }}>{exp.position}</p>
                  <p style={{ margin: "2px 0", fontSize: "10px", fontStyle: "italic", color: "#475569" }}>{exp.company}{exp.location ? `, ${exp.location}` : ""}</p>
                </div>
                <p style={{ margin: 0, fontSize: "9.5px", color: "#64748b", fontStyle: "italic", flexShrink: 0 }}>
                  {exp.startDate} – {exp.current ? "Present" : exp.endDate}
                </p>
              </div>
              {exp.description && (
                <div style={{ marginTop: "6px", paddingLeft: "12px" }}>
                  {exp.description.split("\n").filter(Boolean).map((line, li) => (
                    <p key={li} style={{ margin: "2px 0", fontSize: "10px", color: "#374151", lineHeight: 1.6 }}>
                      {line.startsWith("•") ? line : `• ${line}`}
                    </p>
                  ))}
                </div>
              )}
            </div>
          ))}
        </ClassicSection>
      )}

      {education.length > 0 && (
        <ClassicSection title="Education">
          {education.map((edu) => (
            <div key={edu.id} style={{ marginBottom: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div>
                  <p style={{ margin: 0, fontWeight: 700, fontSize: "11px" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</p>
                  <p style={{ margin: "2px 0", fontSize: "10px", fontStyle: "italic", color: "#475569" }}>{edu.institution}{edu.location ? `, ${edu.location}` : ""}</p>
                  {edu.gpa && <p style={{ margin: "2px 0", fontSize: "9.5px", color: "#64748b" }}>GPA: {edu.gpa}</p>}
                </div>
                <p style={{ margin: 0, fontSize: "9.5px", color: "#64748b", fontStyle: "italic", flexShrink: 0 }}>
                  {edu.startDate} – {edu.current ? "Present" : edu.endDate}
                </p>
              </div>
            </div>
          ))}
        </ClassicSection>
      )}

      <div style={{ display: "flex", gap: "32px" }}>
        {skills.length > 0 && (
          <div style={{ flex: 1 }}>
            <ClassicSection title="Skills">
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {skills.map((skill) => (
                  <span key={skill.id} style={{ fontSize: "9.5px", border: "1px solid #cbd5e1", padding: "2px 8px", borderRadius: "2px", color: "#374151" }}>
                    {skill.name} · {SKILL_LEVELS[skill.level - 1]}
                  </span>
                ))}
              </div>
            </ClassicSection>
          </div>
        )}

        {languages.length > 0 && (
          <div style={{ flex: 1 }}>
            <ClassicSection title="Languages">
              {languages.map((lang) => (
                <div key={lang.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                  <span style={{ fontSize: "10px" }}>{lang.name}</span>
                  <span style={{ fontSize: "9.5px", color: "#64748b", fontStyle: "italic" }}>{lang.proficiency}</span>
                </div>
              ))}
            </ClassicSection>
          </div>
        )}
      </div>

      {projects.length > 0 && (
        <ClassicSection title="Projects">
          {projects.map((proj, i) => (
            <div key={proj.id} style={{ marginBottom: i < projects.length - 1 ? "12px" : 0 }}>
              <p style={{ margin: 0, fontWeight: 700, fontSize: "11px" }}>{proj.name}{proj.url ? ` — ${proj.url}` : ""}</p>
              {proj.technologies && <p style={{ margin: "2px 0", fontSize: "9.5px", fontStyle: "italic", color: "#475569" }}>Technologies: {proj.technologies}</p>}
              {proj.description && <p style={{ margin: "4px 0 0 12px", fontSize: "10px", lineHeight: 1.6 }}>• {proj.description}</p>}
            </div>
          ))}
        </ClassicSection>
      )}

      {certifications.length > 0 && (
        <ClassicSection title="Certifications">
          {certifications.map((cert) => (
            <div key={cert.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
              <div>
                <span style={{ fontWeight: 600, fontSize: "10.5px" }}>{cert.name}</span>
                <span style={{ fontSize: "10px", color: "#475569", fontStyle: "italic" }}> — {cert.issuer}</span>
              </div>
              <span style={{ fontSize: "9.5px", color: "#64748b" }}>{cert.date}</span>
            </div>
          ))}
        </ClassicSection>
      )}
    </div>
  );
}

function ClassicSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: "18px" }}>
      <h2 style={{ fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: "1px solid #94a3b8", paddingBottom: "4px", marginBottom: "10px", margin: "0 0 10px" }}>{title}</h2>
      {children}
    </div>
  );
}
