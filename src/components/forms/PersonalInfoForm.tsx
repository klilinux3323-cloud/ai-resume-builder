"use client";

import { PersonalInfo } from "@/lib/types";
import { User, Mail, Phone, MapPin, Globe, Link, Code, Briefcase } from "lucide-react";

interface Props {
  data: PersonalInfo;
  onChange: (data: PersonalInfo) => void;
}

export default function PersonalInfoForm({ data, onChange }: Props) {
  const handleChange = (field: keyof PersonalInfo, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <FormField icon={<User size={15} />} label="First Name" placeholder="John" value={data.firstName} onChange={(v) => handleChange("firstName", v)} required />
        <FormField icon={<User size={15} />} label="Last Name" placeholder="Doe" value={data.lastName} onChange={(v) => handleChange("lastName", v)} required />
      </div>
      <FormField icon={<Briefcase size={15} />} label="Job Title" placeholder="Software Engineer" value={data.jobTitle || ""} onChange={(v) => handleChange("jobTitle", v)} />
      <FormField icon={<Mail size={15} />} label="Email" placeholder="john.doe@example.com" value={data.email} onChange={(v) => handleChange("email", v)} required type="email" />
      <div className="grid grid-cols-2 gap-4">
        <FormField icon={<Phone size={15} />} label="Phone" placeholder="+1 (555) 000-0000" value={data.phone} onChange={(v) => handleChange("phone", v)} />
        <FormField icon={<MapPin size={15} />} label="Location" placeholder="New York, NY" value={data.location} onChange={(v) => handleChange("location", v)} />
      </div>
      <FormField icon={<Globe size={15} />} label="Website" placeholder="https://yourwebsite.com" value={data.website || ""} onChange={(v) => handleChange("website", v)} />
      <FormField icon={<Link size={15} />} label="LinkedIn" placeholder="linkedin.com/in/johndoe" value={data.linkedin || ""} onChange={(v) => handleChange("linkedin", v)} />
      <FormField icon={<Code size={15} />} label="GitHub" placeholder="github.com/johndoe" value={data.github || ""} onChange={(v) => handleChange("github", v)} />
    </div>
  );
}

interface FieldProps {
  icon?: React.ReactNode;
  label: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  type?: string;
}

function FormField({ icon, label, placeholder, value, onChange, required, type = "text" }: FieldProps) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-600 mb-1.5">
        {label} {required && <span className="text-rose-500">*</span>}
      </label>
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            {icon}
          </div>
        )}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full bg-white border border-slate-200 rounded-lg py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition ${icon ? "pl-9 pr-3" : "px-3"}`}
        />
      </div>
    </div>
  );
}
