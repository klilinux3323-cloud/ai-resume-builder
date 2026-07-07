"use client";

import { useState, useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Download, Loader2, Printer } from "lucide-react";
import { ResumeData } from "@/lib/types";
import { defaultResumeData } from "@/lib/defaults";
import ResumePreview from "@/components/ResumePreview";

export default function DownloadPage() {
  const params = useParams();
  const id = params.id as string;
  const [resume, setResume] = useState<ResumeData>({ ...defaultResumeData });
  const [loading, setLoading] = useState(true);
  const printRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (id && id !== "new") {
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
            });
          }
        })
        .catch(console.error)
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [id]);

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <Loader2 className="animate-spin text-indigo-500" size={32} />
      </div>
    );
  }

  return (
    <>
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { margin: 0; padding: 0; background: white; }
          .print-area { width: 210mm; min-height: 297mm; margin: 0; padding: 0; box-shadow: none; }
        }
      `}</style>

      <div className="min-h-screen bg-slate-200">
        {/* Controls - hidden on print */}
        <div className="no-print bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href={`/builder/${id}`} className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-800 transition">
              <ArrowLeft size={16} />
              Back to Editor
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm font-bold"
            >
              <Printer size={16} />
              Print / Save as PDF
            </button>
          </div>
        </div>

        {/* Instructions - hidden on print */}
        <div className="no-print max-w-2xl mx-auto px-6 py-4">
          <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <Download size={18} className="text-indigo-500 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-indigo-700 mb-1">How to Save as PDF</p>
                <ol className="text-xs text-indigo-600 space-y-1 list-decimal list-inside">
                  <li>Click &quot;Print / Save as PDF&quot; button above</li>
                  <li>In the print dialog, choose &quot;Save as PDF&quot; as the destination</li>
                  <li>Set margins to &quot;None&quot; or &quot;Minimum&quot; for best results</li>
                  <li>Make sure &quot;Background graphics&quot; is checked</li>
                  <li>Click Save</li>
                </ol>
              </div>
            </div>
          </div>
        </div>

        {/* Resume - shown as A4 page */}
        <div className="flex justify-center pb-12 no-print">
          <div
            ref={printRef}
            className="bg-white shadow-2xl print-area"
            style={{ width: "794px", minHeight: "1123px" }}
          >
            <ResumePreview data={resume} scale={1} />
          </div>
        </div>

        {/* Print-only version */}
        <div className="hidden print:block print-area bg-white">
          <ResumePreview data={resume} scale={1} />
        </div>
      </div>
    </>
  );
}
