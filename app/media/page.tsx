import Image from "next/image";
import KisaNav from "@/components/KisaNav";
import KisaFooter from "@/components/KisaFooter";

const mediaFeatures = [
  {
    pub: "AI Founder Review",
    title: "Founder & editor of an AI media publication",
    desc: "Building a platform focused on AI founders, leadership, entrepreneurship and the people shaping the future of work.",
    href: "https://aifounderreview.com/",
    cta: "Visit publication →",
  },
  {
    pub: "SUNO FM",
    title: "Podcast conversations and media appearances",
    desc: "Conversations around creators, AI, entrepreneurship, media, technology and digital culture.",
    href: "/speaking",
    cta: "View speaking →",
  },
  {
    pub: "AI Time Journal",
    title: "Published contributor on AI and business",
    desc: "Writing connected to artificial intelligence, automation, business operations and human systems.",
    href: "https://aitimejournal.com/profile/kisa-fatima",
    cta: "Read profile →",
  },
  {
    pub: "LinkedIn",
    title: "Professional voice on operations and creator strategy",
    desc: "Thought leadership on marketing, creator ecosystems, AI workflows, visibility and execution.",
    href: "https://www.linkedin.com/in/kisafatima/",
    cta: "View LinkedIn →",
  },
  {
    pub: "PR & Media Placements",
    title: "Founder positioning and media strategy",
    desc: "Portfolio work includes media placement support for STEM entrepreneurs and founder visibility campaigns.",
    href: "/experience",
    cta: "See proof →",
  },
  {
    pub: "Creator Ecosystem",
    title: "Influencer and brand storytelling",
    desc: "Experience across creator management, brand partnerships, campaign execution and social-first storytelling.",
    href: "/services",
    cta: "Explore services →",
  },
];

const mediaStats = [
  {
    value: "50+",
    label: "STEM founders supported",
  },
  {
    value: "100+",
    label: "creator campaigns managed",
  },
  {
    value: "10M+",
    label: "campaign impressions delivered",
  },
];

export default function MediaPage() {
  return (
    <main>
      <KisaNav />

      <section className="page-hero blue">
        <p className="eyebrow yellow">Media</p>
        <h1>
          I don&apos;t just manage creators. <em>I am one.</em>
        </h1>
        <p>
          Kisa&apos;s work sits at the intersection of media, creator strategy,
          AI, operations and global storytelling. Through publishing, podcast
          conversations and thought leadership, she explores how technology and
          people shape the future of work.
        </p>
      </section>

      <section className="creator-section">
        <div>
          <p className="eyebrow creator-eyebrow">Creator Presence</p>
          <h2 className="creator-h2">
            Building visibility through <em>real voice and proof.</em>
          </h2>
          <p className="creator-p">
            From founding AI Founder Review and contributing to AI Time Journal
            to podcast appearances and creator ecosystem work, Kisa combines
            strategic thinking with real-world execution.
          </p>

          <p className="creator-p">
            Her media work connects founder storytelling, creator economy
            insights, PR strategy and the practical realities of building
            systems that people actually pay attention to.
          </p>

          <a
            className="btn-blue"
            href="https://www.linkedin.com/in/kisafatima/"
            target="_blank"
            rel="noopener noreferrer"
          >
            View LinkedIn
          </a>
        </div>

        <div className="photo-main media-photo">
          <Image
            src="/images/kisa-speaking.jpg"
            alt="Kisa Fatima in a podcast recording studio"
            fill
            priority
            sizes="(min-width: 900px) 50vw, 100vw"
            className="hero-photo"
          />
        </div>
      </section>

      <section className="proof-section proof-section-alt">
        <p className="eyebrow">Media Proof</p>

        <h2 className="section-h2">
          Publishing, podcasts and <em>visibility work.</em>
        </h2>

        <div className="media-stat-grid">
          {mediaStats.map((item) => (
            <article className="proof-card" key={item.label}>
              <h3>{item.value}</h3>
              <p className="proof-label">{item.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="writing-section">
        <p className="eyebrow">Media Features</p>
        <h2 className="section-h2">
          Platforms, conversations and <em>public voice.</em>
        </h2>

        <div className="writing-grid">
          {mediaFeatures.map((item) =>
            item.href.startsWith("http") ? (
              <a
                className="writing-card"
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <p className="wc-pub">{item.pub}</p>
                <h3 className="wc-title">{item.title}</h3>
                <p className="wc-desc">{item.desc}</p>
                <span className="writing-link">{item.cta}</span>
              </a>
            ) : (
              <a className="writing-card" key={item.title} href={item.href}>
                <p className="wc-pub">{item.pub}</p>
                <h3 className="wc-title">{item.title}</h3>
                <p className="wc-desc">{item.desc}</p>
                <span className="writing-link">{item.cta}</span>
              </a>
            )
          )}
        </div>
      </section>

      <KisaFooter />
    </main>
  );
}