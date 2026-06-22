import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import KisaNav from "@/components/KisaNav";
import KisaFooter from "@/components/KisaFooter";

export const metadata: Metadata = {
  title: "Speaking",
  description:
    "Invite Kisa Fatima for conferences, podcasts, panels and industry conversations on creator economy, AI systems, operations, marketing and media.",
};

const speakingTopics = [
  "Creator Economy",
  "AI & Automation",
  "Marketing Operations",
  "Influencer Ecosystems",
  "Founder Visibility",
  "Media Building",
];

const discussionAreas = [
  {
    title: "The Future of Creator Economies",
    desc: "How creator ecosystems are evolving beyond brand deals into long-term businesses and media brands.",
  },
  {
    title: "AI That Actually Helps People Work",
    desc: "Practical applications of AI, automation and operational systems that improve execution.",
  },
  {
    title: "Building Media in the AI Era",
    desc: "Lessons from launching and growing AI Founder Review and creator-focused publications.",
  },
  {
    title: "Marketing Operations at Scale",
    desc: "The systems behind high-performing campaigns, creator programs and marketing teams.",
  },
  {
    title: "Women, Leadership & Global Careers",
    desc: "Building confidence, visibility and opportunities across international environments.",
  },
  {
    title: "Founder Storytelling",
    desc: "How founders can build trust, authority and visibility through media and content.",
  },
];

const speakingStats = [
  {
    value: "100+",
    label: "creator campaigns managed",
  },
  {
    value: "10M+",
    label: "campaign impressions",
  },
  {
    value: "4+",
    label: "countries lived & worked in",
  },
];

export default function SpeakingPage() {
  return (
    <main>
      <KisaNav />

      <section className="page-hero blue">
        <p className="eyebrow yellow">Speaking</p>

        <h1>
          Conversations on creators, AI, operations and{" "}
          <em>building things that last.</em>
        </h1>

        <p>
          Kisa speaks about creator ecosystems, AI-powered workflows,
          operational excellence, founder visibility, media-building and what it
          actually takes to execute ideas at scale.
        </p>
      </section>

      <section className="creator-section">
        <div>
          <p className="eyebrow creator-eyebrow">Topics</p>

          <h2 className="creator-h2">
            Talks, panels and conversations that{" "}
            <em>go beyond theory.</em>
          </h2>

          <p className="creator-p">
            Every session is grounded in real-world experience across creator
            campaigns, AI systems, media publishing, operations and global
            collaboration.
          </p>

          <div className="talk-topics">
            {speakingTopics.map((topic) => (
              <span className="talk-topic" key={topic}>
                {topic}
              </span>
            ))}
          </div>

          <Link href="/contact" className="btn-blue">
            Invite Kisa →
          </Link>
        </div>

        <div className="photo-main media-photo">
          <Image
            src="/images/kisa-speaking.jpg"
            alt="Kisa Fatima speaking on radio and podcast platforms"
            fill
            priority
            sizes="(min-width: 900px) 50vw, 100vw"
            className="hero-photo"
          />
        </div>
      </section>

      <section className="proof-section proof-section-alt">
        <p className="eyebrow">Why These Conversations Matter</p>

        <h2 className="section-h2">
          Ideas backed by <em>real execution.</em>
        </h2>

        <div className="media-stat-grid">
          {speakingStats.map((item) => (
            <article className="proof-card" key={item.label}>
              <h3>{item.value}</h3>
              <p className="proof-label">{item.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="writing-section">
        <p className="eyebrow">Popular Discussion Areas</p>

        <h2 className="section-h2">
          What audiences usually want to <em>talk about.</em>
        </h2>

        <div className="writing-grid">
          {discussionAreas.map((item) => (
            <article className="writing-card" key={item.title}>
              <h3 className="wc-title">{item.title}</h3>
              <p className="wc-desc">{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <h2>
          Looking for a speaker who combines strategy, execution and{" "}
          <em>real-world experience?</em>
        </h2>

        <p>
          Available for podcasts, panels, conferences, workshops, university
          events and industry conversations.
        </p>

        <div className="cta-row">
          <Link href="/contact" className="btn-white">
            Book Kisa
          </Link>
        </div>
      </section>

      <KisaFooter />
    </main>
  );
}