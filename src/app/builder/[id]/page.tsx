"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Save, ArrowLeft, Download, Eye, EyeOff, Sparkles,
  User, Briefcase, GraduationCap, Star, FolderOpen, Award, Languages, Palette,
  FileText, Loader2, Check
} from "lucide-react";
import { ResumeData } from "@/lib/types";
import { defaultResumeData } from "@/lib/defaults";
import PersonalInfoForm from "@/components/forms/PersonalInfoForm";
import SummaryForm from "@/components/forms/SummaryForm";
import ExperienceForm from "@/components/forms/ExperienceForm";
import EducationForm from "@/components/forms/EducationForm";
import SkillsForm from "@/components/forms/SkillsForm";
import ProjectsForm from "@/components/forms/ProjectsForm";
import CertificationsForm from "@/components/forms/CertificationsForm";
import LanguagesForm from "@/components/forms/LanguagesForm";
import TemplateSelector from "@/components/TemplateSelector";
import ResumePreview from "@/components/ResumePreview";

const TABS = [
  { id: "personal", label: "Personal", icon: User },
  { id: "summary", label: "Summary", icon: FileText },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "skills", label: "Skills", icon: Star },
  { id: "projects", label: "Projects", icon: FolderOpen },
  { id: "certifications", label: "Certifications", icon: Award },
  { id: "languages", label: "Languages", icon: Languages },
  { id: "template", label: "Template", icon: Palette },
];

export default function BuilderPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const isNew = id === "new";

  const [resume, setResume] = useState<ResumeData>({ ...defaultResumeData });
  const [activeTab, setActiveTab] = useState("personal");
  const [showPreview, setShowPreview] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(!isNew);
  const [previewScale, setPreviewScale] = useState(0.6);
  const previewContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isNew) {
      fetch(`/api/resumes/${id}`)
        .then((r) => r.json())
        .then((data) => {
          if (data && !data.error) {
            setResume({
              id: data.id,
              title: data.title,
              template: data.template,
              personalInfo: data.personalInfo as ResumeData["personalInfo"],
              summary: data.summary || "",
              experience: (data.experience as ResumeData["experience"]) || [],
              education: (data.education as ResumeData["education"]) || [],
              skills: (data.skills as ResumeData["skills"]) || [],
              projects: (data.projects as ResumeData["projects"]) || [],
              certifications: (data.certifications as ResumeData["certifications"]) || [],
              languages: (data.languages as ResumeData["languages"]) || [],
              createdAt: data.createdAt,
              updatedAt: data.updatedAt,
            });
          }
        })
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [id, isNew]);

  useEffect(() => {
    const updateScale = () => {
      if (previewContainerRef.current) {
        const containerWidth = previewContainerRef.current.offsetWidth - 32;
        const scale = Math.min(containerWidth / 794, 0.75);
        setPreviewScale(scale);
      }
    };
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, [showPreview]);

  const updateResume = useCallback(<K extends keyof ResumeData>(field: K, value: ResumeData[K]) => {
    setResume((prev) => ({ ...prev, [field]: value }));
    setSaved(false);
  }, []);

  const save = async () => {
    setSaving(true);
    try {
      if (isNew) {
        const res = await fetch("/api/resumes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(resume),
        });
        const data = await res.json();
        if (data.id) {
          router.replace(`/builder/${data.id}`);
          setResume((prev) => ({ ...prev, id: data.id }));
        }
      } else {
        await fetch(`/api/resumes/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(resume),
        });
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const downloadPDF = () => {
    window.open(`/builder/${isNew ? "new" : id}/download`, "_blank");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <div className="flex items-center gap-3 text-slate-500">
          <Loader2 className="animate-spin" size={24} />
          <span>Loading resume...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Top Bar */}
      <div className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between sticky top-0 z-40 shadow-sm">
        <div className="flex items-center gap-3">
          <Link href="/" className="p-2 hover:bg-slate-100 rounded-lg transition text-slate-500">
            <ArrowLeft size={18} />
          </Link>
          <div>
            <input
              type="text"
              value={resume.title}
              onChange={(e) => updateResume("title", e.target.value)}
              className="text-base font-bold text-slate-800 bg-transparent outline-none hover:bg-slate-100 rounded px-2 py-0.5 transition focus:bg-slate-100 focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowPreview(!showPreview)}
            className="hidden md:flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition"
          >
            {showPreview ? <EyeOff size={16} /> : <Eye size={16} />}
            {showPreview ? "Hide" : "Show"} Preview
          </button>
          <button
            onClick={downloadPDF}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition"
          >
            <Download size={16} />
            <span className="hidden sm:inline">Download</span>
          </button>
          <button
            onClick={save}
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2 text-sm font-bold bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition"
          >
            {saving ? (
              <Loader2 size={15} className="animate-spin" />
            ) : saved ? (
              <Check size={15} />
            ) : (
              <Save size={15} />
            )}
            {saved ? "Saved!" : "Save"}
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel - Form */}
        <div className={`${showPreview ? "w-full md:w-[420px]" : "w-full"} flex flex-col bg-slate-50 border-r border-slate-200 overflow-hidden`}>
          {/* Section Tabs */}
          <div className="overflow-x-auto border-b border-slate-200 bg-white">
            <div className="flex min-w-max">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex flex-col items-center gap-1 px-3 py-2.5 text-xs font-semibold transition border-b-2 ${
                      activeTab === tab.id
                        ? "border-indigo-500 text-indigo-600 bg-indigo-50"
                        : "border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <Icon size={16} />
                    <span className="whitespace-nowrap">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Form Content */}
          <div className="flex-1 overflow-y-auto p-4">
            {activeTab === "personal" && (
              <PersonalInfoForm
                data={resume.personalInfo}
                onChange={(d) => updateResume("personalInfo", d)}
              />
            )}
            {activeTab === "summary" && (
              <SummaryForm
                summary={resume.summary}
                personalInfo={resume.personalInfo}
                experience={resume.experience}
                skills={resume.skills}
                onChange={(s) => updateResume("summary", s)}
              />
            )}
            {activeTab === "experience" && (
              <ExperienceForm
                experience={resume.experience}
                onChange={(d) => updateResume("experience", d)}
              />
            )}
            {activeTab === "education" && (
              <EducationForm
                education={resume.education}
                onChange={(d) => updateResume("education", d)}
              />
            )}
            {activeTab === "skills" && (
              <SkillsForm
                skills={resume.skills}
                jobTitle={resume.personalInfo.jobTitle}
                onChange={(d) => updateResume("skills", d)}
              />
            )}
            {activeTab === "projects" && (
              <ProjectsForm
                projects={resume.projects}
                onChange={(d) => updateResume("projects", d)}
              />
            )}
            {activeTab === "certifications" && (
              <CertificationsForm
                certifications={resume.certifications}
                onChange={(d) => updateResume("certifications", d)}
              />
            )}
            {activeTab === "languages" && (
              <LanguagesForm
                languages={resume.languages}
                onChange={(d) => updateResume("languages", d)}
              />
            )}
            {activeTab === "template" && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-800 mb-1">Choose Template</h3>
                  <p className="text-xs text-slate-500 mb-3">Select a design that matches your style</p>
                  <TemplateSelector
                    selected={resume.template}
                    onSelect={(t) => updateResume("template", t)}
                  />
                </div>
              </div>
            )}
          </div>

          {/* AI Tips */}
          <div className="p-4 border-t border-slate-200 bg-gradient-to-r from-indigo-50 to-purple-50">
            <div className="flex items-start gap-2">
              <Sparkles size={14} className="text-indigo-500 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-indigo-700">AI-Powered</p>
                <p className="text-xs text-indigo-600">Look for the ✨ AI buttons to auto-generate professional content.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Preview */}
        {showPreview && (
          <div ref={previewContainerRef} className="hidden md:flex flex-1 flex-col bg-slate-200 overflow-hidden">
            <div className="bg-slate-300 border-b border-slate-300 px-4 py-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Live Preview</span>
              <span className="text-xs text-slate-500">{Math.round(previewScale * 100)}% zoom</span>
            </div>
            <div className="flex-1 overflow-y-auto p-4 flex justify-center">
              <div
                className="bg-white shadow-2xl"
                style={{
                  width: `${794 * previewScale}px`,
                  minHeight: `${1123 * previewScale}px`,
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                <ResumePreview data={resume} scale={previewScale} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
