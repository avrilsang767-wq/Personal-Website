import { Download, Eye } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionShell from "../components/SectionShell";
import {
  careerDirection,
  certificates,
  educationTimeline,
  profile,
  projects,
  skillGroups,
  teachingExperiences,
} from "../data/site";

function Resume() {
  return (
    <main>
      <PageHero
        eyebrow="Resume"
        title="在线简历"
        description="集中展示教育背景、证书、技能、项目和经历。当前先预留 PDF 下载入口，后续可以接入正式简历文件。"
      />
      <SectionShell>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="border border-mist bg-white p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">
              Profile
            </p>
            <h2 className="mt-3 text-2xl font-bold text-navy">{profile.name}</h2>
            <p className="mt-4 leading-7 text-steel">{profile.intro}</p>

            <div className="mt-6 grid gap-3">
              {profile.roles.map((role) => (
                <p
                  key={role}
                  className="border-l-2 border-gold bg-pearl px-4 py-3 text-sm font-semibold text-graphite"
                >
                  {role}
                </p>
              ))}
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <button className="inline-flex items-center justify-center gap-2 bg-navy px-5 py-3 text-sm font-semibold text-white">
                <Eye size={18} />
                在线浏览
              </button>
              <button className="inline-flex items-center justify-center gap-2 border border-navy/15 bg-white px-5 py-3 text-sm font-semibold text-navy">
                <Download size={18} />
                下载 PDF（预留）
              </button>
            </div>
          </div>

          <div className="border border-mist bg-white p-6 sm:p-8">
            <section>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">
                Education
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-navy">
                教育背景
              </h2>
              <div className="mt-6 grid gap-4">
                {educationTimeline.slice(0, 3).map((item) => (
                  <article key={item.title} className="border border-mist bg-porcelain p-5">
                    <p className="text-sm font-semibold text-gold">{item.time}</p>
                    <h3 className="mt-2 text-lg font-bold text-navy">{item.title}</h3>
                    <p className="mt-2 leading-7 text-steel">{item.detail}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="mt-10">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">
                Skills
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-navy">
                专业能力
              </h2>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {skillGroups.map((group) => (
                  <article key={group.title} className="border border-mist bg-porcelain p-5">
                    <h3 className="text-lg font-bold text-navy">{group.title}</h3>
                    <ul className="mt-4 space-y-2 text-sm leading-6 text-steel">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section className="mt-10 grid gap-6 md:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">
                  Certificates
                </p>
                <h2 className="mt-3 text-2xl font-bold text-navy">专业证书</h2>
                <ul className="mt-5 space-y-3 leading-7 text-steel">
                  {certificates.map((item) => (
                    <li key={item.title}>{item.title}：{item.status}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">
                  Direction
                </p>
                <h2 className="mt-3 text-2xl font-bold text-navy">职业方向</h2>
                <p className="mt-5 leading-7 text-steel">{careerDirection}</p>
              </div>
            </section>

            <section className="mt-10 grid gap-6 md:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">
                  Projects
                </p>
                <h2 className="mt-3 text-2xl font-bold text-navy">项目作品</h2>
                <ul className="mt-5 space-y-3 leading-7 text-steel">
                  {projects.map((item) => (
                    <li key={item.title}>{item.title}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">
                  Experience
                </p>
                <h2 className="mt-3 text-2xl font-bold text-navy">教学经历</h2>
                <ul className="mt-5 space-y-3 leading-7 text-steel">
                  {teachingExperiences.slice(0, 3).map((item) => (
                    <li key={item.title}>{item.title}</li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        </div>
      </SectionShell>
    </main>
  );
}

export default Resume;
