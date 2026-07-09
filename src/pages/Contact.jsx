import { Github, Mail, MessageCircle } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionShell from "../components/SectionShell";
import { profile } from "../data/site";

function Contact() {
  const contactItems = [
    { icon: Mail, label: "邮箱", value: profile.email },
    { icon: Github, label: "GitHub", value: profile.github },
    { icon: MessageCircle, label: "微信二维码", value: profile.wechat },
  ];

  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title="联系方式"
        description="预留邮箱、GitHub、微信二维码和社交媒体入口，后续可以补充合作说明或预约沟通入口。"
      />
      <SectionShell>
        <div className="grid gap-6 lg:grid-cols-3">
          {contactItems.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.label}
                className="border border-mist bg-white p-6 transition hover:-translate-y-1 hover:shadow-soft"
              >
                <Icon className="text-gold" size={26} />
                <h2 className="mt-5 text-2xl font-bold text-navy">{item.label}</h2>
                <p className="mt-4 leading-7 text-steel">{item.value}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-8 border border-mist bg-navy p-6 text-white">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">
            Collaboration
          </p>
          <h2 className="mt-3 text-2xl font-bold">合作与求职展示入口</h2>
          <p className="mt-4 max-w-3xl leading-8 text-white/75">
            后续可以在这里增加求职意向、可合作方向、教育科技项目介绍、作品链接和社交媒体入口。
          </p>
        </div>
      </SectionShell>
    </main>
  );
}

export default Contact;
