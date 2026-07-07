import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { resumes } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function GET() {
  try {
    const allResumes = await db
      .select()
      .from(resumes)
      .orderBy(desc(resumes.updatedAt));
    return NextResponse.json(allResumes);
  } catch (error) {
    console.error("Error fetching resumes:", error);
    return NextResponse.json({ error: "Failed to fetch resumes" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const [newResume] = await db
      .insert(resumes)
      .values({
        title: body.title || "Untitled Resume",
        template: body.template || "modern",
        personalInfo: body.personalInfo || {},
        summary: body.summary || "",
        experience: body.experience || [],
        education: body.education || [],
        skills: body.skills || [],
        projects: body.projects || [],
        certifications: body.certifications || [],
        languages: body.languages || [],
      })
      .returning();
    return NextResponse.json(newResume, { status: 201 });
  } catch (error) {
    console.error("Error creating resume:", error);
    return NextResponse.json({ error: "Failed to create resume" }, { status: 500 });
  }
}
