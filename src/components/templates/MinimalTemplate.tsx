"use client";

import { ResumeData } from "@/lib/types";

interface Props {
  data: ResumeData;
  scale?: number;
}

export default function MinimalTemplate({ data, scale = 1 }: Props) {
  const { personalInfo: pi, summary, experience, education, skills, projects, certifications, languages } = data;

  return (
    <div
      style={{
        transform: `scale(${scale})`,
        transformOrigin: "top left",
        width: scale !== 1 ? `${100 / scale}%` : "100%",
        fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
        backgroundColor: "#fff",
        color: "#0f172a",
        fontSize: "10px",
        padding: "48px 48px 32px",
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: "28px" }}>
        <h1 style={{ fontSize: "30px", fontWeight: 300, margin: 0, letterSpacing: "-1px", color: "#0f172a" }}>
          <span style={{ fontWeight: 700 }}>{pi.firstName || "First"}</span> {pi.lastName || "Last"}
        </h1>
        {pi.jobTitle && (
          <p style={{ fontSize: "12px", color: "#64748b", margin: "4px 0 0", fontWeight: 400 }}>{pi.jobTitle}</p>
        )}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "10px", fontSize: "9.5px", color: "#64748b" }}>
          {pi.email && <span>{pi.email}</span>}
          {pi.phone && <span>{pi.phone}</span>}
          {pi.location && <span>{pi.location}</span>}
          {pi.linkedin && <span>{pi.linkedin}</span>}
          {pi.github && <span>{pi.github}</span>}
          {pi.website && <span>{pi.website}</span>}
        </div>
      </div>

      {summary && (
        <MinSection title="About">
          <p style={{ margin: 0, lineHeight: 1.8, fontSize: "10.5px", color: "#374151", fontWeight: 300 }}>{summary}</p>
        </MinSection>
      )}

      {experience.length > 0 && (
        <MinSection title="Experience">
          {experience.map((exp, i) => (
            <div key={exp.id} style={{ marginBottom: i < experience.length - 1 ? "18px" : 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <p style={{ margin: 0, fontWeight: 600, fontSize: "11px" }}>{exp.position}</p>
                <p style={{ margin: 0, fontSize: "9.5px", color: "#94a3b8" }}>{exp.startDate} – {exp.current ? "Present" : exp.endDate}</p>
              </div>
              <p style={{ margin: "2px 0 0", fontSize: "10px", color: "#64748b" }}>{exp.company}{exp.location ? `, ${exp.location}` : ""}</p>
              {exp.description && (
                <div style={{ marginTop: "6px" }}>
                  {exp.description.split("\n").filter(Boolean).map((line, li) => (
                    <p key={li} style={{ margin: "2px 0", fontSize: "10px", color: "#374151", lineHeight: 1.6, fontWeight: 300 }}>
                      {line.startsWith("•") ? line : `· ${line}`}
                    </p>
                  ))}
                </div>
              )}
            </div>
          ))}
        </MinSection>
      )}

      {education.length > 0 && (
        <MinSection title="Education">
          {education.map((edu) => (
            <div key={edu.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
              <div>
                <p style={{ margin: 0, fontWeight: 600, fontSize: "11px" }}>{edu.degree}{edu.field ? `, ${edu.field}` : ""}</p>
                <p style={{ margin: "2px 0", fontSize: "10px", color: "#64748b" }}>{edu.institution}</p>
                {edu.gpa && <p style={{ margin: "2px 0", fontSize: "9.5px", color: "#94a3b8" }}>GPA: {edu.gpa}</p>}
              </div>
              <p style={{ margin: 0, fontSize: "9.5px", color: "#94a3b8", flexShrink: 0 }}>{edu.startDate} – {edu.current ? "Present" : edu.endDate}</p>
            </div>
          ))}
        </MinSection>
      )}

      <div style={{ display: "flex", gap: "40px" }}>
        {skills.length > 0 && (
          <div style={{ flex: 2 }}>
            <MinSection title="Skills">
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {skills.map((skill) => (
                  <span key={skill.id} style={{ fontSize: "9.5px", background: "#f1f5f9", padding: "3px 10px", borderRadius: "20px", color: "#374151" }}>
                    {skill.name}
                  </span>
                ))}
              </div>
            </MinSection>
          </div>
        )}

        {languages.length > 0 && (
          <div style={{ flex: 1 }}>
            <MinSection title="Languages">
              {languages.map((lang) => (
                <p key={lang.id} style={{ margin: "4px 0", fontSize: "10px" }}>
                  {lang.name} <span style={{ color: "#94a3b8" }}>({lang.proficiency})</span>
                </p>
              ))}
            </MinSection>
          </div>
        )}
      </div>

      {projects.length > 0 && (
        <MinSection title="Projects">
          {projects.map((proj, i) => (
            <div key={proj.id} style={{ marginBottom: i < projects.length - 1 ? "14px" : 0 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
                <p style={{ margin: 0, fontWeight: 600, fontSize: "11px" }}>{proj.name}</p>
                {proj.url && <span style={{ fontSize: "9px", color: "#94a3b8" }}>{proj.url}</span>}
              </div>
              {proj.technologies && <p style={{ margin: "2px 0", fontSize: "9.5px", color: "#64748b" }}>{proj.technologies}</p>}
              {proj.description && <p style={{ margin: "4px 0 0", fontSize: "10px", color: "#374151", lineHeight: 1.6, fontWeight: 300 }}>{proj.description}</p>}
            </div>
          ))}
        </MinSection>
      )}

      {certifications.length > 0 && (
        <MinSection title="Certifications">
          {certifications.map((cert) => (
            <div key={cert.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
              <div>
                <span style={{ fontWeight: 600, fontSize: "10.5px" }}>{cert.name}</span>
                <span style={{ fontSize: "10px", color: "#64748b" }}> · {cert.issuer}</span>
              </div>
              <span style={{ fontSize: "9.5px", color: "#94a3b8" }}>{cert.date}</span>
            </div>
          ))}
        </MinSection>
      )}
    </div>
  );
}

function MinSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: "22px" }}>
      <p style={{ margin: "0 0 8px", fontSize: "9px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "2px", color: "#94a3b8" }}>{title}</p>
      {children}
    </div>
  );
}
