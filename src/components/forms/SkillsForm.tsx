"use client";

import { useState } from "react";
import { SkillItem } from "@/lib/types";
import { Plus, Trash2, Sparkles, Loader2 } from "lucide-react";
import { v4 as uuidv4 } from "uuid";
import { SKILL_LEVELS, SKILL_CATEGORIES } from "@/lib/defaults";

interface Props {
  skills: SkillItem[];
  jobTitle?: string;
  onChange: (data: SkillItem[]) => void;
}

const emptySkill = (): SkillItem => ({
  id: uuidv4(),
  name: "",
  level: 3,
  category: "Technical",
});

export default function SkillsForm({ skills, jobTitle, onChange }: Props) {
  const [loading, setLoading] = useState(false);
  const [newSkillName, setNewSkillName] = useState("");
  const [newSkillLevel, setNewSkillLevel] = useState(3);
  const [newSkillCat, setNewSkillCat] = useState("Technical");

  const add = () => {
    if (!newSkillName.trim()) return;
    onChange([...skills, { id: uuidv4(), name: newSkillName.trim(), level: newSkillLevel, category: newSkillCat }]);
    setNewSkillName("");
  };

  const remove = (id: string) => onChange(skills.filter((s) => s.id !== id));

  const update = (id: string, field: keyof SkillItem, value: string | number) => {
    onChange(skills.map((s) => (s.id === id ? { ...s, [field]: value } : s)));
  };

  const generateSkills = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "skills",
          data: { jobTitle, existingSkills: skills.map((s) => s.name).join(", ") },
        }),
      });
      const json = await res.json();
      if (!json.error && Array.isArray(json.result)) {
        const newSkills: SkillItem[] = json.result.map((s: { name: string; level: number; category: string }) => ({
          id: uuidv4(),
          name: s.name,
          level: Math.min(5, Math.max(1, s.level)),
          category: s.category || "Technical",
        }));
        onChange([...skills, ...newSkills]);
      }
    } catch {
      // silent fail
    } finally {
      setLoading(false);
    }
  };

  const grouped = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, SkillItem[]>);

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button
          onClick={generateSkills}
          disabled={loading}
          className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:from-indigo-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          {loading ? <Loader2 size={13} className="animate-spin" /> : <Sparkles size={13} />}
          AI Suggest Skills
        </button>
      </div>

      {/* Add skill row */}
      <div className="flex gap-2 items-end">
        <div className="flex-1">
          <label className="block text-xs font-semibold text-slate-600 mb-1">Skill Name</label>
          <input
            type="text"
            value={newSkillName}
            onChange={(e) => setNewSkillName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && add()}
            placeholder="e.g. React.js"
            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Level</label>
          <select
            value={newSkillLevel}
            onChange={(e) => setNewSkillLevel(Number(e.target.value))}
            className="bg-white border border-slate-200 rounded-lg px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
          >
            {SKILL_LEVELS.map((l, i) => (
              <option key={i} value={i + 1}>{l}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Category</label>
          <select
            value={newSkillCat}
            onChange={(e) => setNewSkillCat(e.target.value)}
            className="bg-white border border-slate-200 rounded-lg px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
          >
            {SKILL_CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <button
          onClick={add}
          className="flex items-center gap-1 px-3 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm font-semibold"
        >
          <Plus size={15} />
          Add
        </button>
      </div>

      {/* Skills list grouped */}
      {Object.entries(grouped).map(([category, catSkills]) => (
        <div key={category}>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">{category}</p>
          <div className="space-y-2">
            {catSkills.map((skill) => (
              <div key={skill.id} className="flex items-center gap-2 p-2 bg-white border border-slate-200 rounded-lg">
                <input
                  type="text"
                  value={skill.name}
                  onChange={(e) => update(skill.id, "name", e.target.value)}
                  className="flex-1 text-sm bg-transparent outline-none text-slate-800"
                />
                <select
                  value={skill.level}
                  onChange={(e) => update(skill.id, "level", Number(e.target.value))}
                  className="text-xs bg-transparent outline-none text-slate-500 border border-slate-200 rounded px-1 py-0.5"
                >
                  {SKILL_LEVELS.map((l, i) => (
                    <option key={i} value={i + 1}>{l}</option>
                  ))}
                </select>
                <select
                  value={skill.category}
                  onChange={(e) => update(skill.id, "category", e.target.value)}
                  className="text-xs bg-transparent outline-none text-slate-500 border border-slate-200 rounded px-1 py-0.5"
                >
                  {SKILL_CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                {/* Mini level bar */}
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      onClick={() => update(skill.id, "level", i)}
                      className={`w-3 h-3 rounded-sm cursor-pointer transition ${i <= skill.level ? "bg-indigo-500" : "bg-slate-200"}`}
                    />
                  ))}
                </div>
                <button onClick={() => remove(skill.id)} className="text-slate-400 hover:text-rose-500 transition">
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}

      {skills.length === 0 && (
        <div className="text-center py-8 text-slate-400 text-sm">
          No skills added yet. Use AI Suggest or add manually.
        </div>
      )}
    </div>
  );
}
