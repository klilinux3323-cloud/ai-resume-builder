"use client";

import { useState } from "react";
import { EducationItem } from "@/lib/types";
import { Plus, Trash2, ChevronDown, ChevronUp, GripVertical } from "lucide-react";
import { v4 as uuidv4 } from "uuid";

interface Props {
  education: EducationItem[];
  onChange: (data: EducationItem[]) => void;
}

const emptyEdu = (): EducationItem => ({
  id: uuidv4(),
  institution: "",
  degree: "",
  field: "",
  location: "",
  startDate: "",
  endDate: "",
  current: false,
  gpa: "",
  description: "",
});

export default function EducationForm({ education, onChange }: Props) {
  const [openId, setOpenId] = useState<string | null>(education[0]?.id ?? null);

  const add = () => {
    const newEdu = emptyEdu();
    onChange([...education, newEdu]);
    setOpenId(newEdu.id);
  };

  const remove = (id: string) => {
    onChange(education.filter((e) => e.id !== id));
    if (openId === id) setOpenId(null);
  };

  const update = (id: string, field: keyof EducationItem, value: string | boolean) => {
    onChange(education.map((e) => (e.id === id ? { ...e, [field]: value } : e)));
  };

  return (
    <div className="space-y-3">
      {education.map((edu, index) => (
        <div key={edu.id} className="border border-slate-200 rounded-xl overflow-hidden bg-white">
          <div
            className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-slate-50 transition"
            onClick={() => setOpenId(openId === edu.id ? null : edu.id)}
          >
            <div className="flex items-center gap-3">
              <GripVertical size={14} className="text-slate-300" />
              <div>
                <p className="text-sm font-semibold text-slate-800">{edu.degree || `Education ${index + 1}`}</p>
                {edu.institution && <p className="text-xs text-slate-500">{edu.institution}</p>}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={(e) => { e.stopPropagation(); remove(edu.id); }} className="p-1 text-slate-400 hover:text-rose-500 transition">
                <Trash2 size={14} />
              </button>
              {openId === edu.id ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
            </div>
          </div>

          {openId === edu.id && (
            <div className="px-4 pb-4 pt-1 border-t border-slate-100 space-y-3">
              <Field label="Institution *" value={edu.institution} onChange={(v) => update(edu.id, "institution", v)} placeholder="MIT" />
              <div className="grid grid-cols-2 gap-3">
                <Field label="Degree" value={edu.degree} onChange={(v) => update(edu.id, "degree", v)} placeholder="Bachelor's" />
                <Field label="Field of Study" value={edu.field} onChange={(v) => update(edu.id, "field", v)} placeholder="Computer Science" />
              </div>
              <Field label="Location" value={edu.location} onChange={(v) => update(edu.id, "location", v)} placeholder="Cambridge, MA" />
              <div className="grid grid-cols-3 gap-3">
                <Field label="Start Date" value={edu.startDate} onChange={(v) => update(edu.id, "startDate", v)} placeholder="Sep 2018" />
                <Field label="End Date" value={edu.endDate} onChange={(v) => update(edu.id, "endDate", v)} placeholder="May 2022" disabled={edu.current} />
                <Field label="GPA" value={edu.gpa || ""} onChange={(v) => update(edu.id, "gpa", v)} placeholder="3.8" />
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={edu.current}
                  onChange={(e) => update(edu.id, "current", e.target.checked)}
                  className="rounded border-slate-300 text-indigo-500 focus:ring-indigo-500"
                />
                <span className="text-xs font-medium text-slate-600">Currently studying here</span>
              </label>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Additional Notes (optional)</label>
                <textarea
                  value={edu.description || ""}
                  onChange={(e) => update(edu.id, "description", e.target.value)}
                  placeholder="Honors, relevant coursework, activities..."
                  rows={2}
                  className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none"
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
        Add Education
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
