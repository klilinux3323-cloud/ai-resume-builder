"use client";

import { TEMPLATES } from "@/lib/defaults";
import { Check } from "lucide-react";

interface Props {
  selected: string;
  onSelect: (id: string) => void;
}

export default function TemplateSelector({ selected, onSelect }: Props) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {TEMPLATES.map((t) => (
        <button
          key={t.id}
          onClick={() => onSelect(t.id)}
          className={`relative p-3 rounded-xl border-2 text-left transition ${
            selected === t.id
              ? "border-indigo-500 bg-indigo-50"
              : "border-slate-200 bg-white hover:border-indigo-300"
          }`}
        >
          {selected === t.id && (
            <span className="absolute top-2 right-2 w-5 h-5 bg-indigo-500 rounded-full flex items-center justify-center">
              <Check size={11} className="text-white" />
            </span>
          )}
          {/* Mini preview */}
          <div
            className="w-full h-16 rounded-lg mb-2 flex items-end p-2 gap-1"
            style={{ background: `linear-gradient(135deg, ${t.colors[0]}, ${t.colors[1]})` }}
          >
            <div className="w-8 h-1 bg-white rounded opacity-80" />
            <div className="flex-1 space-y-1">
              <div className="h-0.5 bg-white rounded opacity-60 w-full" />
              <div className="h-0.5 bg-white rounded opacity-40 w-3/4" />
            </div>
          </div>
          <p className="text-sm font-bold text-slate-800">{t.name}</p>
          <p className="text-xs text-slate-500 mt-0.5">{t.description}</p>
        </button>
      ))}
    </div>
  );
}
