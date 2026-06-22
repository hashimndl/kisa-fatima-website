import KisaNav from "@/components/KisaNav";
import KisaFooter from "@/components/KisaFooter";
import { experience } from "@/lib/kisa-redesign";

const campaignHighlights = [
  {
    title: "Embrace Sanitary Pads",
    metric: "10M+ impressions",
    desc: "Award-winning Ramadan campaign addressing cultural taboos around menstruation across Pakistan.",
  },
  {
    title: "Rose Petal Tissues",
    metric: "100+ child creators",
    desc: "Kid-driven hygiene campaign promoting healthy habits through fun, relatable creator content.",
  },
  {
    title: "IGI Life Insurance",
    metric: "Story-led campaign",
    desc: "Family security and financial planning campaigns built around emotional resonance.",
  },
  {
    title: "Fintech Campaigns",
    metric: "75+ creators",
    desc: "Crypto education, user onboarding, podcasts and influencer operations across Dubai, Pakistan and Indonesia.",
  },
  {
    title: "Jaecoo & OMODA",
    metric: "Automotive launches",
    desc: "Car launch and national display campaigns with PakWheels, influencer test drives and live event coverage.",
  },
  {
    title: "Affiliate Program",
    metric: "300+ influencers",
    desc: "12-month always-on affiliate program across TikTok and Instagram.",
  },
];

const expertise = [
  "Creator campaign strategy",
  "Influencer operations",
  "PR and media placements",
  "Podcast production",
  "Founder positioning",
  "AI and marketing systems",
];

export default function ExperiencePage() {
  return (
    <main>
      <KisaNav />

      <section className="page-hero dark experience-hero">
        <p className="eyebrow">Experience</p>
        <h1>
          Where I&apos;ve built, operated and <em>made things happen.</em>
        </h1>
        <p>
          A career across operations, marketing, creator strategy, AI systems,
          campaign execution, influencer management and global project
          environments.
        </p>
      </section>

      <section className="experience-page-section">
        <div className="experience-page-list">
          {experience.map((item) => (
            <article className="experience-page-item" key={item.company}>
              <div className="experience-company">
                <p>{item.company}</p>
                <span>{item.period}</span>
              </div>

              <div className="experience-content">
                <h2>{item.role}</h2>
                <p>{item.desc}</p>
                {item.badge && <span className="exp-badge">{item.badge}</span>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="proof-section proof-section-alt">
        <p className="eyebrow">Campaign Proof</p>

        <h2 className="section-h2">
          Selected campaigns across brands, creators and{" "}
          <em>real audiences.</em>
        </h2>

        <div className="campaign-grid">
          {campaignHighlights.map((campaign) => (
            <article className="campaign-card" key={campaign.title}>
              <p className="campaign-metric">{campaign.metric}</p>
              <h3>{campaign.title}</h3>
              <p>{campaign.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="proof-section">
        <p className="eyebrow">Core Expertise</p>

        <h2 className="section-h2">
          The work behind the <em>visible results.</em>
        </h2>

        <div className="expertise-strip">
          {expertise.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>

      <KisaFooter />
    </main>
  );
}