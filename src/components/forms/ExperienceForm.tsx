"use client";

import { useState } from "react";
import { ExperienceItem } from "@/lib/types";
import { Plus, Trash2, Sparkles, Loader2, ChevronDown, ChevronUp, GripVertical } from "lucide-react";
import { v4 as uuidv4 } from "uuid";

interface Props {
  experience: ExperienceItem[];
  onChange: (data: ExperienceItem[]) => void;
}

const emptyExp = (): ExperienceItem => ({
  id: uuidv4(),
  company: "",
  position: "",
  location: "",
  startDate: "",
  endDate: "",
  current: false,
  description: "",
});

export default function ExperienceForm({ experience, onChange }: Props) {
  const [openId, setOpenId] = useState<string | null>(experience[0]?.id ?? null);
  const [aiLoadingId, setAiLoadingId] = useState<string | null>(null);

  const add = () => {
    const newExp = emptyExp();
    onChange([...experience, newExp]);
    setOpenId(newExp.id);
  };

  const remove = (id: string) => {
    onChange(experience.filter((e) => e.id !== id));
    if (openId === id) setOpenId(null);
  };

  const update = (id: string, field: keyof ExperienceItem, value: string | boolean) => {
    onChange(experience.map((e) => (e.id === id ? { ...e, [field]: value } : e)));
  };

  const generateBullets = async (exp: ExperienceItem) => {
    setAiLoadingId(exp.id);
    try {
      const res = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "experience",
          data: { position: exp.position, company: exp.company, description: exp.description },
        }),
      });
      const json = await res.json();
      if (!json.error) {
        update(exp.id, "description", json.result);
      }
    } catch {
      // silent fail
    } finally {
      setAiLoadingId(null);
    }
  };

  return (
    <div className="space-y-3">
      {experience.map((exp, index) => (
        <div key={exp.id} className="border border-slate-200 rounded-xl overflow-hidden bg-white">
          <div
            className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-slate-50 transition"
            onClick={() => setOpenId(openId === exp.id ? null : exp.id)}
          >
            <div className="flex items-center gap-3">
              <GripVertical size={14} className="text-slate-300" />
              <div>
                <p className="text-sm font-semibold text-slate-800">{exp.position || `Experience ${index + 1}`}</p>
                {exp.company && <p className="text-xs text-slate-500">{exp.company}</p>}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={(e) => { e.stopPropagation(); remove(exp.id); }}
                className="p-1 text-slate-400 hover:text-rose-500 transition"
              >
                <Trash2 size={14} />
              </button>
              {openId === exp.id ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
            </div>
          </div>

          {openId === exp.id && (
            <div className="px-4 pb-4 pt-1 border-t border-slate-100 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <Field label="Job Title *" value={exp.position} onChange={(v) => update(exp.id, "position", v)} placeholder="Software Engineer" />
                <Field label="Company *" value={exp.company} onChange={(v) => update(exp.id, "company", v)} placeholder="Acme Corp" />
              </div>
              <Field label="Location" value={exp.location} onChange={(v) => update(exp.id, "location", v)} placeholder="New York, NY" />
              <div className="grid grid-cols-2 gap-3">
                <Field label="Start Date" value={exp.startDate} onChange={(v) => update(exp.id, "startDate", v)} placeholder="Jan 2021" />
                <Field label="End Date" value={exp.endDate} onChange={(v) => update(exp.id, "endDate", v)} placeholder="Dec 2023" disabled={exp.current} />
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={exp.current}
                  onChange={(e) => update(exp.id, "current", e.target.checked)}
                  className="rounded border-slate-300 text-indigo-500 focus:ring-indigo-500"
                />
                <span className="text-xs font-medium text-slate-600">I currently work here</span>
              </label>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-slate-600">Description</label>
                  <button
                    onClick={() => generateBullets(exp)}
                    disabled={aiLoadingId === exp.id || !exp.position}
                    className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:from-indigo-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                  >
                    {aiLoadingId === exp.id ? <Loader2 size={11} className="animate-spin" /> : <Sparkles size={11} />}
                    AI Write
                  </button>
                </div>
                <textarea
                  value={exp.description}
                  onChange={(e) => update(exp.id, "description", e.target.value)}
                  placeholder="• Describe your responsibilities and achievements&#10;• Use bullet points for better readability&#10;• Include metrics and quantifiable results"
                  rows={4}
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
        Add Experience
      </button>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, disabled }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; disabled?: boolean }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-600 mb-1">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition disabled:opacity-50 disabled:bg-slate-50"
      />
    </div>
  );
}
