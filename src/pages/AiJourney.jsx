import PageHero from "../components/PageHero";
import SectionShell from "../components/SectionShell";
import Timeline from "../components/Timeline";
import { aiTimeline } from "../data/site";

function AiJourney() {
  return (
    <main>
      <PageHero
        eyebrow="AI Journey"
        title="AI 学习历程"
        description="用时间轴展示我学习 ChatGPT、Codex、AI Agent、React 和软件开发的过程。"
      />
      <SectionShell>
        <Timeline items={aiTimeline} />
      </SectionShell>
    </main>
  );
}

export default AiJourney;
