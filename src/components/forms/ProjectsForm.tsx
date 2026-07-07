"use client";

import { useState } from "react";
import { ProjectItem } from "@/lib/types";
import { Plus, Trash2, Sparkles, Loader2, ChevronDown, ChevronUp, GripVertical } from "lucide-react";
import { v4 as uuidv4 } from "uuid";

interface Props {
  projects: ProjectItem[];
  onChange: (data: ProjectItem[]) => void;
}

const emptyProject = (): ProjectItem => ({
  id: uuidv4(),
  name: "",
  description: "",
  technologies: "",
  url: "",
});

export default function ProjectsForm({ projects, onChange }: Props) {
  const [openId, setOpenId] = useState<string | null>(projects[0]?.id ?? null);
  const [aiLoadingId, setAiLoadingId] = useState<string | null>(null);

  const add = () => {
    const newProj = emptyProject();
    onChange([...projects, newProj]);
    setOpenId(newProj.id);
  };

  const remove = (id: string) => {
    onChange(projects.filter((p) => p.id !== id));
    if (openId === id) setOpenId(null);
  };

  const update = (id: string, field: keyof ProjectItem, value: string) => {
    onChange(projects.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };

  const generateDescription = async (proj: ProjectItem) => {
    if (!proj.name) return;
    setAiLoadingId(proj.id);
    try {
      const res = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "project",
          data: { name: proj.name, technologies: proj.technologies, context: proj.description },
        }),
      });
      const json = await res.json();
      if (!json.error) update(proj.id, "description", json.result);
    } catch {
      // silent
    } finally {
      setAiLoadingId(null);
    }
  };

  return (
    <div className="space-y-3">
      {projects.map((proj, index) => (
        <div key={proj.id} className="border border-slate-200 rounded-xl overflow-hidden bg-white">
          <div
            className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-slate-50 transition"
            onClick={() => setOpenId(openId === proj.id ? null : proj.id)}
          >
            <div className="flex items-center gap-3">
              <GripVertical size={14} className="text-slate-300" />
              <div>
                <p className="text-sm font-semibold text-slate-800">{proj.name || `Project ${index + 1}`}</p>
                {proj.technologies && <p className="text-xs text-slate-500">{proj.technologies}</p>}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={(e) => { e.stopPropagation(); remove(proj.id); }} className="p-1 text-slate-400 hover:text-rose-500 transition">
                <Trash2 size={14} />
              </button>
              {openId === proj.id ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
            </div>
          </div>

          {openId === proj.id && (
            <div className="px-4 pb-4 pt-1 border-t border-slate-100 space-y-3">
              <Field label="Project Name *" value={proj.name} onChange={(v) => update(proj.id, "name", v)} placeholder="Portfolio Website" />
              <Field label="Technologies" value={proj.technologies} onChange={(v) => update(proj.id, "technologies", v)} placeholder="React, Next.js, Tailwind CSS" />
              <Field label="Project URL" value={proj.url || ""} onChange={(v) => update(proj.id, "url", v)} placeholder="https://github.com/user/project" />
              <div className="grid grid-cols-2 gap-3">
                <Field label="Start Date" value={proj.startDate || ""} onChange={(v) => update(proj.id, "startDate", v)} placeholder="Jan 2024" />
                <Field label="End Date" value={proj.endDate || ""} onChange={(v) => update(proj.id, "endDate", v)} placeholder="Mar 2024" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-slate-600">Description</label>
                  <button
                    onClick={() => generateDescription(proj)}
                    disabled={aiLoadingId === proj.id || !proj.name}
                    className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:from-indigo-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                  >
                    {aiLoadingId === proj.id ? <Loader2 size={11} className="animate-spin" /> : <Sparkles size={11} />}
                    AI Write
                  </button>
                </div>
                <textarea
                  value={proj.description}
                  onChange={(e) => update(proj.id, "description", e.target.value)}
                  placeholder="Describe what you built, your role, and the impact..."
                  rows={3}
                  className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none"
                />
              </div>
            </div>
          )}
        </div>
      ))}

      <button
        onClick={add}
        className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-slate-300 rounded-xl text-sm font-semibold text-slate-500 hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50 transition"
      >
        <Plus size={16} />
        Add Project
      </button>
    </div>
  );
}

function Field({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-600 mb-1">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
      />
    </div>
  );
}
