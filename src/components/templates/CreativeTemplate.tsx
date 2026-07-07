"use client";

import { ResumeData, SkillItem } from "@/lib/types";
import { SKILL_LEVELS } from "@/lib/defaults";

interface Props {
  data: ResumeData;
  scale?: number;
}

export default function CreativeTemplate({ data, scale = 1 }: Props) {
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
        display: "flex",
      }}
    >
      {/* Left Sidebar */}
      <div style={{ width: "200px", flexShrink: 0, background: "#0891b2", color: "white", padding: "32px 20px", minHeight: "100%" }}>
        {/* Avatar */}
        <div style={{ width: "80px", height: "80px", borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px", fontWeight: 700, margin: "0 auto 16px" }}>
          {(pi.firstName?.[0] || "?")}{(pi.lastName?.[0] || "")}
        </div>

        <h1 style={{ fontSize: "16px", fontWeight: 700, margin: "0 0 2px", textAlign: "center", lineHeight: 1.2 }}>
          {pi.firstName || "First"}<br />{pi.lastName || "Last"}
        </h1>
        {pi.jobTitle && (
          <p style={{ fontSize: "9.5px", textAlign: "center", opacity: 0.85, margin: "4px 0 16px", lineHeight: 1.4 }}>{pi.jobTitle}</p>
        )}

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.3)", paddingTop: "16px", marginTop: "8px" }}>
          <SideTitle>Contact</SideTitle>
          {pi.email && <SideItem label="Email" value={pi.email} />}
          {pi.phone && <SideItem label="Phone" value={pi.phone} />}
          {pi.location && <SideItem label="Location" value={pi.location} />}
          {pi.linkedin && <SideItem label="LinkedIn" value={pi.linkedin} />}
          {pi.github && <SideItem label="GitHub" value={pi.github} />}
          {pi.website && <SideItem label="Web" value={pi.website} />}
        </div>

        {education.length > 0 && (
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.3)", paddingTop: "16px", marginTop: "16px" }}>
            <SideTitle>Education</SideTitle>
            {education.map((edu) => (
              <div key={edu.id} style={{ marginBottom: "10px" }}>
                <p style={{ margin: 0, fontWeight: 700, fontSize: "10px" }}>{edu.degree}</p>
                {edu.field && <p style={{ margin: "1px 0", fontSize: "9px", opacity: 0.85 }}>{edu.field}</p>}
                <p style={{ margin: "1px 0", fontSize: "9px", opacity: 0.75 }}>{edu.institution}</p>
                <p style={{ margin: "1px 0", fontSize: "8.5px", opacity: 0.65 }}>{edu.startDate} – {edu.current ? "Now" : edu.endDate}</p>
                {edu.gpa && <p style={{ margin: "1px 0", fontSize: "8.5px", opacity: 0.65 }}>GPA: {edu.gpa}</p>}
              </div>
            ))}
          </div>
        )}

        {Object.keys(groupedSkills).length > 0 && (
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.3)", paddingTop: "16px", marginTop: "16px" }}>
            <SideTitle>Skills</SideTitle>
            {Object.entries(groupedSkills).map(([category, catSkills]) => (
              <div key={category} style={{ marginBottom: "10px" }}>
                <p style={{ margin: "0 0 4px", fontSize: "8.5px", fontWeight: 700, opacity: 0.7, textTransform: "uppercase", letterSpacing: "0.5px" }}>{category}</p>
                {catSkills.map((skill) => (
                  <div key={skill.id} style={{ marginBottom: "3px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontSize: "9.5px" }}>{skill.name}</span>
                      <span style={{ fontSize: "8.5px", opacity: 0.7 }}>{SKILL_LEVELS[skill.level - 1]}</span>
                    </div>
                    <div style={{ height: "2px", background: "rgba(255,255,255,0.25)", borderRadius: "2px", marginTop: "2px" }}>
                      <div style={{ height: "100%", width: `${(skill.level / 5) * 100}%`, background: "rgba(255,255,255,0.85)", borderRadius: "2px" }} />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {languages.length > 0 && (
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.3)", paddingTop: "16px", marginTop: "16px" }}>
            <SideTitle>Languages</SideTitle>
            {languages.map((lang) => (
              <div key={lang.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                <span style={{ fontSize: "9.5px" }}>{lang.name}</span>
                <span style={{ fontSize: "8.5px", opacity: 0.7 }}>{lang.proficiency}</span>
              </div>
            ))}
          </div>
        )}

        {certifications.length > 0 && (
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.3)", paddingTop: "16px", marginTop: "16px" }}>
            <SideTitle>Certifications</SideTitle>
            {certifications.map((cert) => (
              <div key={cert.id} style={{ marginBottom: "8px" }}>
                <p style={{ margin: 0, fontWeight: 600, fontSize: "9.5px" }}>{cert.name}</p>
                <p style={{ margin: "1px 0", fontSize: "8.5px", opacity: 0.75 }}>{cert.issuer} · {cert.date}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right Content */}
      <div style={{ flex: 1, padding: "32px 28px" }}>
        {summary && (
          <CreativeSection title="About Me" color="#0891b2">
            <p style={{ margin: 0, lineHeight: 1.7, fontSize: "10.5px", color: "#374151" }}>{summary}</p>
          </CreativeSection>
        )}

        {experience.length > 0 && (
          <CreativeSection title="Work Experience" color="#0891b2">
            {experience.map((exp, i) => (
              <div key={exp.id} style={{ marginBottom: i < experience.length - 1 ? "18px" : 0, position: "relative", paddingLeft: "16px" }}>
                <div style={{ position: "absolute", left: 0, top: "4px", width: "8px", height: "8px", borderRadius: "50%", background: "#0891b2" }} />
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div>
                    <p style={{ margin: 0, fontWeight: 700, fontSize: "11px" }}>{exp.position}</p>
                    <p style={{ margin: "2px 0", fontSize: "10px", color: "#0891b2", fontWeight: 600 }}>{exp.company}{exp.location ? ` · ${exp.location}` : ""}</p>
                  </div>
                  <span style={{ fontSize: "9.5px", color: "#94a3b8", flexShrink: 0, background: "#f0f9ff", padding: "2px 8px", borderRadius: "12px", height: "fit-content" }}>
                    {exp.startDate} – {exp.current ? "Present" : exp.endDate}
                  </span>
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
          </CreativeSection>
        )}

        {projects.length > 0 && (
          <CreativeSection title="Projects" color="#0891b2">
            {projects.map((proj, i) => (
              <div key={proj.id} style={{ marginBottom: i < projects.length - 1 ? "14px" : 0, background: "#f0f9ff", borderRadius: "8px", padding: "10px 12px", borderLeft: "3px solid #0891b2" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <p style={{ margin: 0, fontWeight: 700, fontSize: "11px" }}>{proj.name}</p>
                  {proj.url && <span style={{ fontSize: "9px", color: "#0891b2" }}>{proj.url}</span>}
                </div>
                {proj.technologies && <p style={{ margin: "2px 0", fontSize: "9.5px", color: "#0891b2", fontWeight: 500 }}>{proj.technologies}</p>}
                {proj.description && <p style={{ margin: "6px 0 0", fontSize: "10px", color: "#374151", lineHeight: 1.5 }}>{proj.description}</p>}
              </div>
            ))}
          </CreativeSection>
        )}
      </div>
    </div>
  );
}

function SideTitle({ children }: { children: React.ReactNode }) {
  return <p style={{ margin: "0 0 8px", fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px" }}>{children}</p>;
}

function SideItem({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ marginBottom: "6px" }}>
      <p style={{ margin: 0, fontSize: "8px", opacity: 0.65, textTransform: "uppercase", letterSpacing: "0.5px" }}>{label}</p>
      <p style={{ margin: "1px 0 0", fontSize: "9.5px", wordBreak: "break-all" }}>{value}</p>
    </div>
  );
}

function CreativeSection({ title, color, children }: { title: string; color: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: "22px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
        <div style={{ width: "4px", height: "18px", background: color, borderRadius: "2px" }} />
        <h2 style={{ margin: 0, fontSize: "13px", fontWeight: 700, color: "#1e293b" }}>{title}</h2>
      </div>
      {children}
    </div>
  );
}
