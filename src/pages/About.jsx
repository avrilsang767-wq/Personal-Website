import PageHero from "../components/PageHero";
import SectionShell from "../components/SectionShell";
import { aboutSections, careerDirection, profile } from "../data/site";

function About() {
  return (
    <main>
      <PageHero
        eyebrow="About"
        title="个人简介"
        description="这里用于展示我的教育背景、教学理念、职业目标、AI 学习方向和软件开发学习经历。"
      />
      <SectionShell>
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <aside className="border border-mist bg-navy p-6 text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">
              Profile
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold">
              你好，我是 {profile.name}
            </h2>
            <p className="mt-5 leading-8 text-white/75">{profile.intro}</p>
            <div className="mt-8 grid gap-3">
              {profile.roles.map((role) => (
                <span
                  key={role}
                  className="border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold"
                >
                  {role}
                </span>
              ))}
            </div>
          </aside>

          <div className="grid gap-6 sm:grid-cols-2">
            {aboutSections.map((section) => (
              <article
                key={section.title}
                className="border border-mist bg-white p-6 transition hover:-translate-y-1 hover:shadow-soft"
              >
                <h2 className="text-xl font-bold text-navy">{section.title}</h2>
                <p className="mt-4 leading-7 text-steel">{section.body}</p>
              </article>
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell className="bg-porcelain">
        <div className="max-w-4xl border-l-4 border-gold bg-pearl p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">
            Career Direction
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-navy">
            职业发展方向
          </h2>
          <p className="mt-5 text-lg leading-8 text-steel">{careerDirection}</p>
        </div>
      </SectionShell>
    </main>
  );
}

export default About;
