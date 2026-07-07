"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Plus, FileText, Trash2, Clock, Sparkles, Zap, Shield,
  Download, Star, Edit3, ChevronRight, Brain
} from "lucide-react";
import { ResumeData } from "@/lib/types";
import { TEMPLATES } from "@/lib/defaults";

export default function HomePage() {
  const [resumes, setResumes] = useState<ResumeData[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/resumes")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setResumes(data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const deleteResume = async (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!confirm("Delete this resume?")) return;
    setDeleting(id);
    try {
      await fetch(`/api/resumes/${id}`, { method: "DELETE" });
      setResumes((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      console.error(err);
    } finally {
      setDeleting(null);
    }
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  const getTemplateColor = (templateId: string) => {
    return TEMPLATES.find((t) => t.id === templateId)?.colors || ["#6366f1", "#8b5cf6"];
  };

  const getTemplateName = (templateId: string) => {
    return TEMPLATES.find((t) => t.id === templateId)?.name || "Modern";
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Brain size={16} className="text-white" />
            </div>
            <span className="text-lg font-black text-slate-900">ResumeAI</span>
          </div>
          <Link
            href="/builder/new"
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl text-sm font-bold hover:from-indigo-600 hover:to-purple-700 transition shadow-sm"
          >
            <Plus size={16} />
            New Resume
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div
        className="relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 40%, #4c1d95 100%)",
        }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-20 w-96 h-96 bg-purple-300 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm text-indigo-200 font-medium mb-6">
            <Sparkles size={14} />
            AI-Powered Resume Builder
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-5 leading-tight">
            Build Your Dream
            <span className="block bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-transparent">
              Resume with AI
            </span>
          </h1>
          <p className="text-lg text-indigo-200 max-w-2xl mx-auto mb-8">
            Create professional, ATS-optimized resumes in minutes. Let AI write your summary,
            generate bullet points, and suggest skills tailored to your career.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/builder/new"
              className="flex items-center gap-2 px-6 py-3 bg-white text-indigo-700 rounded-xl font-bold hover:bg-indigo-50 transition shadow-lg text-sm"
            >
              <Plus size={18} />
              Create Free Resume
            </Link>
            <a
              href="#resumes"
              className="flex items-center gap-2 px-6 py-3 border border-white/30 text-white rounded-xl font-semibold hover:bg-white/10 transition text-sm"
            >
              View My Resumes
              <ChevronRight size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
          {[
            { icon: Brain, title: "AI Content Generation", desc: "Auto-generate summaries, bullet points & skills with GPT-4", color: "text-indigo-500", bg: "bg-indigo-50" },
            { icon: Zap, title: "Live Preview", desc: "See your resume update in real-time as you type", color: "text-amber-500", bg: "bg-amber-50" },
            { icon: Shield, title: "ATS Optimized", desc: "Designed to pass Applicant Tracking Systems", color: "text-green-500", bg: "bg-green-50" },
            { icon: Download, title: "Easy Export", desc: "Download as PDF with one click using browser print", color: "text-blue-500", bg: "bg-blue-50" },
          ].map((f) => (
            <div key={f.title} className="bg-white rounded-2xl p-5 border border-slate-200 hover:shadow-md transition">
              <div className={`w-10 h-10 ${f.bg} rounded-xl flex items-center justify-center mb-3`}>
                <f.icon size={20} className={f.color} />
              </div>
              <h3 className="font-bold text-slate-800 mb-1 text-sm">{f.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* My Resumes */}
      <div id="resumes" className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-black text-slate-900">My Resumes</h2>
            <p className="text-sm text-slate-500 mt-0.5">{resumes.length} resume{resumes.length !== 1 ? "s" : ""} saved</p>
          </div>
          <Link
            href="/builder/new"
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition"
          >
            <Plus size={16} />
            New Resume
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-2xl h-48 animate-pulse border border-slate-200" />
            ))}
          </div>
        ) : resumes.length === 0 ? (
          <div className="bg-white rounded-2xl border-2 border-dashed border-slate-300 p-16 text-center">
            <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FileText size={28} className="text-indigo-400" />
            </div>
            <h3 className="text-lg font-bold text-slate-700 mb-2">No resumes yet</h3>
            <p className="text-slate-500 text-sm mb-6">Create your first AI-powered resume to get started.</p>
            <Link
              href="/builder/new"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl text-sm font-bold hover:from-indigo-600 hover:to-purple-700 transition"
            >
              <Plus size={16} />
              Create Your First Resume
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {resumes.map((resume) => {
              const colors = getTemplateColor(resume.template);
              const templateName = getTemplateName(resume.template);
              const pi = resume.personalInfo as Record<string, string>;
              const fullName = [pi?.firstName, pi?.lastName].filter(Boolean).join(" ") || "Unnamed";

              return (
                <Link
                  key={resume.id}
                  href={`/builder/${resume.id}`}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg hover:border-indigo-300 transition-all duration-200"
                >
                  {/* Card Header */}
                  <div
                    className="h-28 p-5 flex flex-col justify-between"
                    style={{ background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})` }}
                  >
                    <div className="flex items-start justify-between">
                      <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white font-bold text-sm">
                        {fullName.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase() || "?"}
                      </div>
                      <span className="text-xs bg-white/20 text-white rounded-full px-2.5 py-1 font-medium">
                        {templateName}
                      </span>
                    </div>
                    <div>
                      <div className="h-1.5 bg-white/30 rounded mb-1.5 w-3/4" />
                      <div className="h-1 bg-white/20 rounded w-1/2" />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-slate-800 text-sm truncate">{resume.title}</h3>
                        <p className="text-xs text-slate-500 truncate">{fullName}{pi?.jobTitle ? ` · ${pi.jobTitle}` : ""}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 mt-3">
                      <div className="flex items-center gap-1 text-xs text-slate-400">
                        <Clock size={11} />
                        {formatDate(resume.updatedAt)}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-slate-400">
                        <Star size={11} />
                        {(resume.skills as unknown[])?.length || 0} skills
                      </div>
                    </div>

                    <div className="flex gap-2 mt-3 pt-3 border-t border-slate-100">
                      <Link
                        href={`/builder/${resume.id}`}
                        className="flex-1 flex items-center justify-center gap-1.5 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-semibold hover:bg-indigo-100 transition"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Edit3 size={12} />
                        Edit
                      </Link>
                      <Link
                        href={`/builder/${resume.id}/download`}
                        className="flex-1 flex items-center justify-center gap-1.5 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-200 transition"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Download size={12} />
                        Download
                      </Link>
                      <button
                        onClick={(e) => resume.id ? deleteResume(resume.id, e) : null}
                        disabled={deleting === resume.id}
                        className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* Templates Section */}
      <div className="bg-white border-t border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-black text-slate-900 mb-2">4 Professional Templates</h2>
            <p className="text-slate-500 text-sm">Choose from our collection of ATS-friendly resume designs</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {TEMPLATES.map((t) => (
              <Link
                key={t.id}
                href="/builder/new"
                className="group text-center hover:scale-105 transition-transform"
              >
                <div
                  className="h-40 rounded-2xl mb-3 flex flex-col items-center justify-center gap-2 p-4 shadow-md group-hover:shadow-lg transition"
                  style={{ background: `linear-gradient(135deg, ${t.colors[0]}, ${t.colors[1]})` }}
                >
                  <div className="w-16 h-1.5 bg-white rounded opacity-80" />
                  <div className="w-12 h-1 bg-white rounded opacity-60" />
                  <div className="mt-2 space-y-1 w-full px-2">
                    <div className="h-1 bg-white rounded opacity-40 w-full" />
                    <div className="h-1 bg-white rounded opacity-30 w-3/4" />
                    <div className="h-1 bg-white rounded opacity-20 w-1/2" />
                  </div>
                </div>
                <p className="font-bold text-slate-800 text-sm">{t.name}</p>
                <p className="text-xs text-slate-500">{t.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Brain size={12} className="text-white" />
            </div>
            <span className="font-black text-white">ResumeAI</span>
          </div>
          <p className="text-sm">Build professional resumes powered by artificial intelligence.</p>
          <p className="text-xs mt-2 text-slate-600">© {new Date().getFullYear()} ResumeAI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
