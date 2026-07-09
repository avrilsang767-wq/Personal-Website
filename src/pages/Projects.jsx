import { ArrowUpRight } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionShell from "../components/SectionShell";
import { projects } from "../data/site";

function Projects() {
  return (
    <main>
      <PageHero
        eyebrow="Projects"
        title="项目作品"
        description="先预留 AI 日程助手、英语学习网站、数学学习辅助工具和个人品牌网站四个项目卡片，后续可逐个完善为作品详情页。"
      />
      <SectionShell>
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="group border border-mist bg-white p-6 transition hover:-translate-y-1 hover:shadow-soft"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">
                    {project.category}
                  </p>
                  <h2 className="mt-3 text-2xl font-bold text-navy">
                    {project.title}
                  </h2>
                </div>
                <ArrowUpRight className="text-gold transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
              <p className="mt-5 leading-7 text-steel">{project.description}</p>
              <div className="mt-8 flex h-36 items-end border border-dashed border-navy/20 bg-pearl p-5">
                <div>
                  <p className="font-display text-4xl font-bold text-navy">
                    0{index + 1}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-steel">
                    {project.status}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </SectionShell>
    </main>
  );
}

export default Projects;
