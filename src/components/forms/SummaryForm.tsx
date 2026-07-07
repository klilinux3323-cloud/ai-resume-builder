"use client";

import { useState } from "react";
import { PersonalInfo, ExperienceItem, SkillItem } from "@/lib/types";
import { Sparkles, Loader2 } from "lucide-react";

interface Props {
  summary: string;
  personalInfo: PersonalInfo;
  experience: ExperienceItem[];
  skills: SkillItem[];
  onChange: (summary: string) => void;
}

export default function SummaryForm({ summary, personalInfo, experience, skills, onChange }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateSummary = async () => {
    setLoading(true);
    setError("");
    try {
      const expText = experience
        .slice(0, 2)
        .map((e) => `${e.position} at ${e.company}`)
        .join(", ");
      const skillText = skills
        .slice(0, 5)
        .map((s) => s.name)
        .join(", ");

      const res = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "summary",
          data: {
            firstName: personalInfo.firstName,
            lastName: personalInfo.lastName,
            jobTitle: personalInfo.jobTitle,
            experience: expText,
            skills: skillText,
          },
        }),
      });
      const json = await res.json();
      if (json.error) throw new Error(json.error);
      onChange(json.result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate summary");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-slate-600">Professional Summary</label>
        <button
          onClick={generateSummary}
          disabled={loading}
          className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:from-indigo-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          {loading ? <Loader2 size={13} className="animate-spin" /> : <Sparkles size={13} />}
          AI Generate
        </button>
      </div>
      <textarea
        value={summary}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Write a compelling professional summary that highlights your expertise, experience, and key achievements..."
        rows={5}
        className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none"
      />
      {error && <p className="text-xs text-rose-500">{error}</p>}
      <p className="text-xs text-slate-400">{summary.length} characters · Aim for 150–300 characters</p>
    </div>
  );
}
