import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

function getOpenAIClient() {
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || "placeholder",
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, data } = body;

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "OpenAI API key not configured" },
        { status: 500 }
      );
    }

    let prompt = "";

    switch (type) {
      case "summary":
        prompt = `Generate a professional resume summary for a ${data.jobTitle || "professional"} named ${data.firstName} ${data.lastName}.
${data.experience ? `They have experience in: ${data.experience}` : ""}
${data.skills ? `Key skills: ${data.skills}` : ""}
Write 2-3 concise, impactful sentences highlighting their expertise and value proposition. Use first person implied (no "I"). Make it ATS-friendly and compelling.`;
        break;

      case "experience":
        prompt = `Write 3-4 professional bullet points for a resume work experience entry:
Position: ${data.position}
Company: ${data.company}
${data.description ? `Context: ${data.description}` : ""}
Make each bullet point start with a strong action verb, include quantifiable achievements where possible, and be ATS-friendly. Output ONLY the bullet points, one per line, starting with "•".`;
        break;

      case "skills":
        prompt = `Suggest 10 relevant professional skills for a ${data.jobTitle || "professional"} resume.
${data.existingSkills ? `Existing skills: ${data.existingSkills}` : ""}
Return ONLY a JSON array of skill objects like: [{"name": "Skill Name", "level": 4, "category": "Category"}]
Level is 1-5 (5=expert). Categories should be: Technical, Soft Skills, Tools, Languages, or Domain.`;
        break;

      case "project":
        prompt = `Write a professional project description for a resume:
Project: ${data.name}
Technologies: ${data.technologies || ""}
${data.context ? `Context: ${data.context}` : ""}
Write 2-3 concise sentences describing what was built, the technologies used, and the impact/outcome. Be specific and results-oriented.`;
        break;

      case "cover_letter":
        prompt = `Write a professional cover letter for:
Applicant: ${data.firstName} ${data.lastName}
Position: ${data.jobTitle}
Company: ${data.company || "the company"}
${data.summary ? `Background: ${data.summary}` : ""}
${data.keySkills ? `Key skills: ${data.keySkills}` : ""}
Write a compelling 3-paragraph cover letter. Be professional, enthusiastic, and tailored. Include an opening, why they're a fit, and a call to action.`;
        break;

      default:
        return NextResponse.json({ error: "Invalid generation type" }, { status: 400 });
    }

    const openai = getOpenAIClient();
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are an expert resume writer and career coach with 15+ years of experience. You write compelling, ATS-optimized resumes that get results.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 600,
    });

    const content = completion.choices[0]?.message?.content || "";

    if (type === "skills") {
      try {
        const jsonMatch = content.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
          const skills = JSON.parse(jsonMatch[0]);
          return NextResponse.json({ result: skills });
        }
      } catch {
        // fallback
      }
    }

    return NextResponse.json({ result: content });
  } catch (error) {
    console.error("AI generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate content" },
      { status: 500 }
    );
  }
}
