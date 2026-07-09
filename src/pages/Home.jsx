import { ArrowRight, Award, BrainCircuit, Code2, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";
import { focusCards, homeHighlights, profile, stats } from "../data/site";

function Home() {
  return (
    <main className="overflow-hidden pt-16">
      <section className="relative min-h-[calc(100vh-4rem)] bg-porcelain">
        <div className="absolute inset-0 glass-line opacity-60" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />

        <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[1.04fr_0.96fr]">
          <div className="animate-rise">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
              AI Education Portfolio
            </p>
            <h1 className="mt-5 font-display text-5xl font-bold leading-tight text-navy sm:text-6xl lg:text-7xl">
              {profile.name}
            </h1>
            <p className="mt-5 max-w-2xl text-2xl font-semibold leading-9 text-ink">
              数学教育背景 · AI 教育科技学习者 · 未来教育产品实践者
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {profile.roles.map((role) => (
                <span
                  key={role}
                  className="border border-mist bg-white px-4 py-2 text-sm font-semibold text-graphite shadow-sm"
                >
                  {role}
                </span>
              ))}
            </div>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-steel">
              {profile.intro}
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/resume"
                className="inline-flex items-center justify-center gap-2 bg-navy px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-ink"
              >
                查看在线简历
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-2 border border-navy/15 bg-white px-6 py-3 text-sm font-semibold text-navy transition hover:-translate-y-0.5 hover:border-gold hover:text-ink"
              >
                查看项目作品
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="relative animate-rise-delayed">
            <div className="mx-auto max-w-[430px] border border-mist bg-white p-5 shadow-soft">
              <div className="aspect-[4/5] overflow-hidden border border-navy/10 bg-pearl">
                <img
                  src={profile.avatar}
                  alt="职业头像占位"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase text-gold">Portrait</p>
                  <p className="mt-1 text-sm text-steel">后续可替换为正式职业头像</p>
                </div>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy font-display text-xl font-bold text-white">
                  N
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-mist bg-navy text-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 sm:px-8 md:grid-cols-3">
          {focusCards.map((item) => (
            <div key={item.label}>
              <p className="text-sm font-semibold uppercase text-gold">{item.label}</p>
              <p className="mt-2 text-xl font-bold">{item.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-pearl px-5 py-12 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <article key={item.label} className="border border-mist bg-white p-5">
              <p className="text-sm font-semibold text-steel">{item.label}</p>
              <p className="mt-2 font-display text-3xl font-bold text-navy">{item.value}</p>
              <p className="mt-3 text-sm leading-6 text-steel">{item.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-porcelain px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-4">
          {[
            { icon: GraduationCap, ...homeHighlights[0] },
            { icon: Award, ...homeHighlights[1] },
            { icon: BrainCircuit, ...homeHighlights[2] },
            { icon: Code2, ...homeHighlights[3] },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="border border-mist bg-white p-6 transition hover:-translate-y-1 hover:shadow-soft"
              >
                <Icon className="text-gold" size={26} />
                <h2 className="mt-5 text-xl font-bold text-navy">{item.title}</h2>
                <p className="mt-3 leading-7 text-steel">{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default Home;
