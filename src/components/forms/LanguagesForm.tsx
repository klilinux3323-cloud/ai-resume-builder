"use client";

import { LanguageItem } from "@/lib/types";
import { Plus, Trash2 } from "lucide-react";
import { v4 as uuidv4 } from "uuid";
import { LANGUAGE_PROFICIENCY } from "@/lib/defaults";

interface Props {
  languages: LanguageItem[];
  onChange: (data: LanguageItem[]) => void;
}

export default function LanguagesForm({ languages, onChange }: Props) {
  const add = () => {
    onChange([...languages, { id: uuidv4(), name: "", proficiency: "Professional" }]);
  };

  const remove = (id: string) => onChange(languages.filter((l) => l.id !== id));

  const update = (id: string, field: keyof LanguageItem, value: string) => {
    onChange(languages.map((l) => (l.id === id ? { ...l, [field]: value } : l)));
  };

  return (
    <div className="space-y-3">
      {languages.map((lang, index) => (
        <div key={lang.id} className="flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-xl">
          <div className="flex-1">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Language</label>
            <input
              type="text"
              value={lang.name}
              onChange={(e) => update(lang.id, "name", e.target.value)}
              placeholder={`Language ${index + 1}`}
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>
          <div className="w-40">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Proficiency</label>
            <select
              value={lang.proficiency}
              onChange={(e) => update(lang.id, "proficiency", e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            >
              {LANGUAGE_PROFICIENCY.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
          <button onClick={() => remove(lang.id)} className="mt-5 p-1 text-slate-400 hover:text-rose-500 transition">
            <Trash2 size={15} />
          </button>
        </div>
      ))}

      <button
        onClick={add}
        className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-slate-300 rounded-xl text-sm font-semibold text-slate-500 hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50 transition"
      >
        <Plus size={16} />
        Add Language
      </button>
    </div>
  );
}
