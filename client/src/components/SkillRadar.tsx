import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from "recharts";
import type { Skill } from "../types/api";

const categories = [
  ["frontend", "Frontend"],
  ["backend", "Backend"],
  ["devops", "DevOps"],
  ["database", "Database"],
  ["tools", "Tools"],
] as const;

export function SkillRadar({ skills }: { skills: Skill[] }) {
  const data = categories.map(([category, subject]) => {
    const scoped = skills.filter((skill) => skill.category === category);
    const average = scoped.length
      ? Math.round(scoped.reduce((sum, skill) => sum + skill.level, 0) / scoped.length)
      : 0;
    return { subject, value: average, fullMark: 100 };
  });

  return (
    <div className="radar-card">
      <ResponsiveContainer width="100%" height={340}>
        <RadarChart data={data} outerRadius={115}>
          <defs>
            <linearGradient id="skillFill" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity={0.55} />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity={0.3} />
            </linearGradient>
          </defs>
          <PolarGrid stroke="rgba(161,161,170,.28)" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: "var(--color-text-secondary)", fontSize: 12 }} />
          <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
          <Tooltip contentStyle={{ background: "var(--color-bg-secondary)", border: "1px solid var(--color-border)" }} />
          <Radar dataKey="value" stroke="#22d3ee" fill="url(#skillFill)" fillOpacity={1} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
