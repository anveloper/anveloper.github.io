import type { Metadata } from "next";
import { PageContainer } from "@/components/page-container";
import { PageHeader } from "@/components/page-header";
import { SkillBadge } from "@/components/skill-badge";
import { Skin } from "@/components/skin";
import { skillCategories } from "@/lib/skill-data";

export const metadata: Metadata = { title: "Skills", description: "기술 스택 및 역량" };

const SkillsPage = () => {
  return (
    <PageContainer>
      <PageHeader title="Skills" koTitle="기술" description="기술 스택 및 역량" />

      <Skin
        tiles={
          <div className="border-t border-border">
            {skillCategories.map((category) => (
              <section
                key={category.title}
                className="grid gap-2 sm:grid-cols-[9rem_1fr] sm:gap-6 py-6 border-b border-border"
              >
                <h2 className="text-base font-bold text-foreground">{category.title}</h2>
                <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
                  {category.skills.map((skill) => (
                    <li key={skill.name} className="flex items-center justify-between gap-3">
                      <span className="text-foreground">{skill.name}</span>
                      {/* 숙련도 — 세 칸 중 채운 칸 수 */}
                      <span
                        className="flex shrink-0 gap-1"
                        role="img"
                        aria-label={`숙련도 ${skill.level}단계 (3단계 중)`}
                      >
                        {[1, 2, 3].map((n) => (
                          <span
                            key={n}
                            className={`size-3 rounded-full border border-foreground ${n <= skill.level ? "bg-foreground" : ""}`}
                          />
                        ))}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        }
        classic={
          <div className="space-y-4">
            {skillCategories.map((category) => (
              <div key={category.title} className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                <span className="text-sm font-medium text-foreground w-28 sm:text-right shrink-0 pt-0.5">
                  {category.title}
                </span>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <SkillBadge key={skill.name} skill={skill} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        }
      />
    </PageContainer>
  );
};

export default SkillsPage;
