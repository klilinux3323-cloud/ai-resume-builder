"use client";

import { ResumeData } from "@/lib/types";
import ModernTemplate from "./templates/ModernTemplate";
import ClassicTemplate from "./templates/ClassicTemplate";
import MinimalTemplate from "./templates/MinimalTemplate";
import CreativeTemplate from "./templates/CreativeTemplate";

interface Props {
  data: ResumeData;
  scale?: number;
}

export default function ResumePreview({ data, scale = 1 }: Props) {
  const templates: Record<string, React.ComponentType<{ data: ResumeData; scale?: number }>> = {
    modern: ModernTemplate,
    classic: ClassicTemplate,
    minimal: MinimalTemplate,
    creative: CreativeTemplate,
  };

  const Template = templates[data.template] || ModernTemplate;

  return <Template data={data} scale={scale} />;
}
