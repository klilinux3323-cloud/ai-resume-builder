"use client";

import { useState } from "react";
import { CertificationItem } from "@/lib/types";
import { Plus, Trash2, ChevronDown, ChevronUp, GripVertical } from "lucide-react";
import { v4 as uuidv4 } from "uuid";

interface Props {
  certifications: CertificationItem[];
  onChange: (data: CertificationItem[]) => void;
}

export default function CertificationsForm({ certifications, onChange }: Props) {
  const [openId, setOpenId] = useState<string | null>(certifications[0]?.id ?? null);

  const add = () => {
    const newCert: CertificationItem = { id: uuidv4(), name: "", issuer: "", date: "", url: "" };
    onChange([...certifications, newCert]);
    setOpenId(newCert.id);
  };

  const remove = (id: string) => {
    onChange(certifications.filter((c) => c.id !== id));
    if (openId === id) setOpenId(null);
  };

  const update = (id: string, field: keyof CertificationItem, value: string) => {
    onChange(certifications.map((c) => (c.id === id ? { ...c, [field]: value } : c)));
  };

  return (
    <div className="space-y-3">
      {certifications.map((cert, index) => (
        <div key={cert.id} className="border border-slate-200 rounded-xl overflow-hidden bg-white">
          <div
            className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-slate-50 transition"
            onClick={() => setOpenId(openId === cert.id ? null : cert.id)}
          >
            <div className="flex items-center gap-3">
              <GripVertical size={14} className="text-slate-300" />
              <div>
                <p className="text-sm font-semibold text-slate-800">{cert.name || `Certification ${index + 1}`}</p>
                {cert.issuer && <p className="text-xs text-slate-500">{cert.issuer}</p>}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={(e) => { e.stopPropagation(); remove(cert.id); }} className="p-1 text-slate-400 hover:text-rose-500 transition">
                <Trash2 size={14} />
              </button>
              {openId === cert.id ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
            </div>
          </div>

          {openId === cert.id && (
            <div className="px-4 pb-4 pt-1 border-t border-slate-100 space-y-3">
              <Field label="Certification Name *" value={cert.name} onChange={(v) => update(cert.id, "name", v)} placeholder="AWS Solutions Architect" />
              <div className="grid grid-cols-2 gap-3">
                <Field label="Issuing Organization" value={cert.issuer} onChange={(v) => update(cert.id, "issuer", v)} placeholder="Amazon Web Services" />
                <Field label="Date" value={cert.date} onChange={(v) => update(cert.id, "date", v)} placeholder="Mar 2024" />
              </div>
              <Field label="Credential URL (optional)" value={cert.url || ""} onChange={(v) => update(cert.id, "url", v)} placeholder="https://..." />
            </div>
          )}
        </div>
      ))}

      <button
        onClick={add}
        className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-slate-300 rounded-xl text-sm font-semibold text-slate-500 hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50 transition"
      >
        <Plus size={16} />
        Add Certification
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
