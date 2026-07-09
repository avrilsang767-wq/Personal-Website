import PageHero from "../components/PageHero";
import SectionShell from "../components/SectionShell";
import Timeline from "../components/Timeline";
import { educationTimeline } from "../data/site";

function Education() {
  return (
    <main>
      <PageHero
        eyebrow="Education"
        title="教育经历时间轴"
        description="展示数学教育专业、师范学习经历、教学实践经历和教师资格相关认证。"
      />
      <SectionShell>
        <Timeline items={educationTimeline} />
      </SectionShell>
    </main>
  );
}

export default Education;
