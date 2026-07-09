import { ClipboardCheck, NotebookPen, Target, UsersRound } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionShell from "../components/SectionShell";
import { teachingExperiences } from "../data/site";

const icons = [UsersRound, NotebookPen, Target, ClipboardCheck];

function Teaching() {
  return (
    <main>
      <PageHero
        eyebrow="Teaching"
        title="教学经历 / 家教经历"
        description="展示教培、家教、学生辅导、课程设计和学习规划等经历，突出教育判断力、沟通能力和长期陪伴式反馈。"
      />
      <SectionShell>
        <div className="grid gap-6 md:grid-cols-2">
          {teachingExperiences.map((experience, index) => {
            const Icon = icons[index % icons.length];
            return (
              <article
                key={experience.title}
                className="border border-mist bg-white p-6 transition hover:-translate-y-1 hover:shadow-soft"
              >
                <div className="flex items-center justify-between gap-4">
                  <Icon className="text-gold" size={28} />
                  <span className="border border-mist bg-pearl px-3 py-1 text-sm font-semibold text-steel">
                    {experience.label}
                  </span>
                </div>
                <h2 className="mt-6 text-2xl font-bold text-navy">
                  {experience.title}
                </h2>
                <p className="mt-4 leading-8 text-steel">{experience.detail}</p>
              </article>
            );
          })}
        </div>
      </SectionShell>
    </main>
  );
}

export default Teaching;
