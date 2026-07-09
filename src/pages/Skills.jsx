import PageHero from "../components/PageHero";
import SectionShell from "../components/SectionShell";
import { skillGroups } from "../data/site";

function Skills() {
  return (
    <main>
      <PageHero
        eyebrow="Skills"
        title="专业技能"
        description="技能模块分为教育教学能力、软件开发能力和 AI 工具应用能力，后续可以继续补充熟练度、案例和成果。"
      />
      <SectionShell>
        <div className="grid gap-6 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="border border-mist bg-white p-6 transition hover:-translate-y-1 hover:shadow-soft"
            >
              <h2 className="text-2xl font-bold text-navy">{group.title}</h2>
              <div className="mt-6 grid gap-3">
                {group.items.map((item) => (
                  <p
                    key={item}
                    className="border-l-2 border-gold bg-pearl px-4 py-3 text-steel"
                  >
                    {item}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </SectionShell>
    </main>
  );
}

export default Skills;
