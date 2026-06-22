import Image from "next/image";
import Link from "next/link";
import KisaNav from "@/components/KisaNav";
import KisaFooter from "@/components/KisaFooter";
import { email, experience, services, stats } from "@/lib/kisa-redesign";

const logoItems = [
  { src: "/images/the-crimson-pr.png", alt: "The Crimson PR", href: "#experience" },
  { src: "/images/echooo-ai.png", alt: "Echooo AI", href: "#experience" },
  { src: "/images/flint-global.png", alt: "Flint Global", href: "#experience" },
  { src: "/images/erasmus-mundus-association.png", alt: "Erasmus Mundus Association", href: "#story" },
  { src: "/images/ai-founder-review.png", alt: "AI Founder Review", href: "https://aifounderreview.com/" },
];

const impactNumbers = [
  { value: "100+", label: "Creator Campaigns", text: "Managed large-scale influencer projects across multiple tiers." },
  { value: "10M+", label: "Impressions", text: "Delivered by the Embrace Ramadan campaign in 15 days." },
  { value: "48%", label: "Engagement", text: "Achieved through authentic, message-driven creator content." },
  { value: "300+", label: "Influencers", text: "Managed through always-on affiliate and creator programs." },
  { value: "75+", label: "Creators Across Regions", text: "Across Dubai, Pakistan and Indonesia." },
  { value: "50+", label: "STEM Founders", text: "Supported through PR and media placement strategy." },
];

const campaignHighlights = [
  { title: "Embrace", desc: "Award-winning Ramadan campaign addressing cultural taboos around menstruation with 10M+ impressions in 15 days." },
  { title: "Rose Petal", desc: "Kid-driven hygiene campaign with 100+ child creators promoting healthy habits through relatable content." },
  { title: "IGI Life Insurance", desc: "Storytelling campaigns focused on family security and financial planning." },
  { title: "Fintech", desc: "Influencer-led crypto education, user onboarding, podcast management and creator operations." },
  { title: "Jaecoo & OMODA", desc: "Automotive launch campaigns with PakWheels, influencer test drives, live event coverage and social storytelling." },
  { title: "Affiliate Program", desc: "12-month always-on affiliate program managing 300+ influencers across TikTok and Instagram." },
];

const mediaPlatforms = [
  { icon: "AR", name: "AI Founder Review", handle: "aifounderreview.com · founder & editor", badge: "My Media Co.", href: "https://aifounderreview.com/" },
  { icon: "SF", name: "SUNO FM", handle: "Podcast conversations and media appearances", badge: "Media", href: "/speaking" },
  { icon: "IG", name: "Instagram", handle: "@kisafateema", badge: "Creator", href: "https://www.instagram.com/kisafateema/" },
  { icon: "LI", name: "LinkedIn", handle: "linkedin.com/in/kisafatima", badge: "Active", href: "https://www.linkedin.com/in/kisafatima/" },
  { icon: "AI", name: "AI Time Journal", handle: "Published contributor", badge: "Published", href: "https://aitimejournal.com/profile/kisa-fatima" },
];

const testimonials = [
  {
    name: "Heather Arnold",
    text: "Kisa is one of the most determined, passionate, and dedicated individuals I have ever met. Her strategic thinking and execution excellence are unmatched.",
  },
  {
    name: "Sarim Nadeem",
    text: "Kisa’s PR strategy got me featured in Forbes and positioned me as a thought leader in the tech space.",
  },
  {
    name: "Saira Khan",
    text: "The Ramadan campaign Kisa led was transformative. She tackled a sensitive cultural topic with authenticity and reached 10M+ impressions in 15 days.",
  },
];

export default function Home() {
  return (
    <main>
      <KisaNav />

      <section className="hero">
        <div className="hero-left">
          <div className="hero-tag">Operations · Marketing · Creator Strategy</div>

          <h1 className="hero-h1">
            Where chaos becomes <em>a masterpiece.</em>
          </h1>

          <p className="hero-sub">
            Ten years. Hundreds of creators. Campaigns across Pakistan, UAE and
            Indonesia. I am not a job title — I&apos;m the person who makes
            things actually happen.
          </p>

          <div className="hero-btns">
            <a href={`mailto:${email}`} className="btn-white">
              Work with me
            </a>
            <Link href="#story" className="btn-outline-white">
              Read my story ↓
            </Link>
          </div>
        </div>

        <div className="hero-right">
          <Image
            src="/images/kisa-fatima-in-nyhavn-copenhagen.png"
            alt="Kisa Fatima"
            fill
            priority
            sizes="(min-width: 900px) 48vw, 100vw"
            className="hero-photo"
          />
          <div className="hero-photo-overlay" />

          <div className="hero-stats-bar">
            {stats.map((stat) => (
              <div className="hero-stat" key={stat.label}>
                <div className="hero-stat-n">{stat.value}</div>
                <div className="hero-stat-l">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="logos-band">
        <div className="logos-label">Worked with</div>
        <div className="logos-row">
          {logoItems.map((logo) =>
            logo.href.startsWith("http") ? (
              <a key={logo.alt} href={logo.href} target="_blank" rel="noopener noreferrer" className="logo-pill">
                <Image src={logo.src} alt={logo.alt} width={150} height={54} />
              </a>
            ) : (
              <Link key={logo.alt} href={logo.href} className="logo-pill">
                <Image src={logo.src} alt={logo.alt} width={150} height={54} />
              </Link>
            )
          )}
        </div>
      </section>

      <section id="story" className="story-section">
        <div className="story-left">
          <div className="story-eyebrow">My Story</div>
          <h2 className="story-h2">
            Started in science. Ended up <em>everywhere.</em>
          </h2>
          <p className="story-pull">
            Life is too short to only learn one thing. So I decided to learn
            everything that matters and get really, really good at all of it.
          </p>
          <span className="story-tag">
            Pakistan · Italy · Denmark · Dubai · Remote
          </span>
        </div>

        <div className="story-right">
          <p className="big">
            Here&apos;s the honest version:{" "}
            <em>I was never meant to end up in marketing.</em>
          </p>

          <p>
            I graduated with a degree in <strong>Environmental Management</strong>.
            Before that, I won a{" "}
            <strong>fully-funded Erasmus Mundus Joint Master Degree</strong>, one
            of the most competitive scholarships in the world.
          </p>

          <p>
            But while everyone around me was planning their environmental
            careers, I was quietly becoming something else entirely. I was
            writing. Communicating. <strong>Making people pay attention.</strong>
          </p>

          <p>
            Living and working across Pakistan, Italy, Denmark and Dubai shaped
            how I think about business, media and community.
          </p>

          <p>
            Every campaign, every piece of writing and every system I build
            reflects a global perspective grounded in execution.
          </p>
        </div>
      </section>

      <section className="ai-strip">
        <div>
          <h3>
            I run the AI. <em>The AI doesn&apos;t run me.</em>
          </h3>

          <p>
            Automation is a tool, not a replacement for thinking. I use AI
            strategically to work faster, build smarter, and free up space for
            the decisions that actually require a human.
          </p>

          <div className="ai-tools">
            {[
              "Notion",
              "n8n",
              "Claude Opus 4.8",
              "AI Automation",
              "Campaign Workflows",
              "Agentic AI",
              "AI Systems Building",
            ].map((tool) => (
              <span className="ai-tool" key={tool}>
                {tool}
              </span>
            ))}
          </div>
        </div>

        <blockquote className="ai-quote">
          Automation handles the repetition. I handle the strategy, the story,
          and the soul.
          <span>— Kisa on working with AI</span>
        </blockquote>
      </section>

      <section className="photo-strip">
        <div className="photo-main">
          <Image
            src="/images/kisa-working.jpg"
            alt="Kisa Fatima working"
            width={900}
            height={900}
          />
        </div>

        <div className="photo-text">
          <h3>
            From <em>Italy to Islamabad</em>, creative space is my ode to living
            on my own terms.
          </h3>

          <p>
            Living and working across Pakistan, Italy, Denmark and Dubai has
            shaped how I think about business, media and community.
          </p>

          <p>
            Every campaign, every piece of writing and every system I build
            reflects a global perspective grounded in execution.
          </p>
        </div>

        <div className="photo-accent">
          <div className="photo-accent-label">Countries lived & worked in</div>
          <div className="photo-accent-big">4+</div>
          <div className="photo-accent-sub">
            Italy. Denmark. Dubai. Pakistan. Same hunger, different skylines.
          </div>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="eyebrow">What I Do</div>

        <h2 className="section-h2">
          Four things I do <em>exceptionally well.</em>
        </h2>

        <div className="services-grid">
          {services.map((svc) => (
            <Link href="/services" className="svc" key={svc.title}>
              <div className="svc-accent" />
              <div className="svc-num">{svc.num}</div>
              <h3 className="svc-title">{svc.title}</h3>
              <p className="svc-desc">{svc.desc}</p>

              <div className="svc-tags">
                {svc.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="proof-section">
        <p className="eyebrow">Impact in Numbers</p>

        <h2 className="section-h2">
          Proof that the work <em>actually moved.</em>
        </h2>

        <div className="proof-grid">
          {impactNumbers.map((item) => (
            <article className="proof-card" key={item.label}>
              <h3>{item.value}</h3>
              <p className="proof-label">{item.label}</p>
              <p className="proof-text">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="edu-banner">
        <div className="edu-logo-wrap">
          <Image src="/images/erasmus-mundus.png" alt="Erasmus Mundus" width={120} height={60} />
          <div className="edu-divider" />
          <Image src="/images/erasmus-mundus-association.png" alt="Erasmus Mundus Association" width={120} height={60} />
        </div>

        <div className="edu-text">
          <h3>
            A fully-funded scholarship, a joint master degree, and{" "}
            <em>a world that opened up.</em>
          </h3>

          <p>
            I was awarded the prestigious Erasmus Mundus Joint Master Degree. It
            took me across borders, exposed me to world-class education, and
            gave me the perspective that still shapes how I think and work
            today.
          </p>

          <span className="edu-badge">
            Erasmus Mundus Scholar · Fully Funded · Joint Master Degree
          </span>
        </div>
      </section>

      <section className="exp-section" id="experience">
        <div className="eyebrow">Experience</div>

        <h2 className="section-h2">
          Where I&apos;ve <em>built things.</em>
        </h2>

        <div className="exp-list">
          {experience.map((item) => (
            <div className="exp-item" key={item.company}>
              <div>
                <div className="exp-co">{item.company}</div>
                <div className="exp-period">{item.period}</div>
              </div>

              <div>
                <h3 className="exp-role">{item.role}</h3>
                <p className="exp-desc">{item.desc}</p>
                {item.badge && <span className="exp-badge">{item.badge}</span>}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="proof-section proof-section-alt">
        <p className="eyebrow">Selected Campaigns</p>

        <h2 className="section-h2">
          Campaigns across brands, creators and <em>real audiences.</em>
        </h2>

        <div className="campaign-grid">
          {campaignHighlights.map((campaign) => (
            <article className="campaign-card" key={campaign.title}>
              <h3>{campaign.title}</h3>
              <p>{campaign.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="creative-section">
        <div>
          <div className="creative-eyebrow">My Creative Space</div>

          <h2 className="creative-h2">
            From Italy to Islamabad <em>this is my safe space.</em>
          </h2>

          <p className="creative-p">
            I&apos;ve lived in different countries, worked across time zones,
            and built things from scratch more times than I can count.
          </p>

          <p className="creative-p">
            This website, this work, this story — it&apos;s not a portfolio.
            It&apos;s proof that when you refuse to be boxed in, interesting
            things happen.
          </p>
        </div>

        <div>
          {[
            "The belief that drives everything|Life is too short to only learn one thing. I want to learn everything I want to learn and I’m not stopping until I do.",
            "On AI & Automation|I run the AI. The AI doesn’t run me. Tools I use with intention, not dependency.",
            "On building in public|I run a media company. I write. I manage campaigns. I share the process honestly because the messy middle is where the real story is.",
          ].map((card) => (
            <div className="creative-card" key={card}>
              <div className="creative-card-label">{card.split("|")[0]}</div>
              <div className="creative-card-text">{card.split("|")[1]}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="creator-section" id="media">
        <div>
          <div className="eyebrow creator-eyebrow">Creator & Media Founder</div>

          <h2 className="creator-h2">
            I don&apos;t just manage creators. I <em>am one.</em>
          </h2>

          <p className="creator-p">
            I run <strong>AI Founder Review</strong>, contribute to public
            conversations around AI and the creator economy, and use media,
            podcasts and writing to explore how people and technology shape the
            future of work.
          </p>

          <p className="creator-p">
            I also create across social, sharing real, unfiltered ideas on
            marketing, operations, AI and the creator economy.
          </p>

          <Link href="/media" className="btn-blue">
            Visit media page →
          </Link>
        </div>

        <div className="media-list">
          {mediaPlatforms.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="media-row"
            >
              <span className="media-icon">{item.icon}</span>
              <span className="media-text">
                <strong>{item.name}</strong>
                <small>{item.handle}</small>
              </span>
              <span className="media-label">{item.badge}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="writing-section" id="writing">
        <p className="eyebrow">Featured Writing</p>

        <h2 className="section-h2">
          Things I have actually <em>written.</em>
        </h2>

        <div className="writing-editorial-grid">
          <a className="writing-feature-card" href="https://www.em-a.eu/post/hoem-kisa-fatima" target="_blank" rel="noopener noreferrer">
            <p className="wc-pub">Erasmus Mundus Association · Humans of Erasmus Mundus · Jun 2019</p>
            <h3 className="wc-title">
              Kisa Fatima, Pakistan: Mediterranean Forestry and Natural
              Resources Management (MEDFOR)
            </h3>
            <p className="wc-desc">
              A personal essay on independence, womanhood, and what it means to
              stop seeking permission to exist fully.
            </p>
            <span className="writing-link">Read full piece on EMA →</span>
          </a>

          <div className="writing-quote-card">
            <blockquote>
              A woman&apos;s life is not her own life: it is a life that has
              been established around approval from others.
            </blockquote>
            <p>Kisa Fatima, writing for EMA</p>
          </div>

          <a className="writing-blue-card" href="https://aifounderreview.com/" target="_blank" rel="noopener noreferrer">
            <p className="wc-pub">AI Founder Review · Founder & Editor</p>
            <h3 className="wc-title">
              The #1 source for AI founder news, leadership and entrepreneurship
            </h3>
            <p className="wc-desc">
              I founded and run this publication spotlighting the people
              building AI.
            </p>
            <span className="writing-link">Visit AI Founder Review →</span>
          </a>

          <a className="writing-feature-card" href="https://aitimejournal.com/profile/kisa-fatima" target="_blank" rel="noopener noreferrer">
            <p className="wc-pub">AI Time Journal · Published Contributor</p>
            <h3 className="wc-title">
              On AI, automation, and what it means for the people doing the
              actual work
            </h3>
            <p className="wc-desc">
              Published contributor covering artificial intelligence, business
              operations and human systems.
            </p>
            <span className="writing-link">Read AI Time Journal profile →</span>
          </a>
        </div>
      </section>

      <section className="testimonial-section">
        <p className="eyebrow">What People Say</p>

        <h2 className="section-h2">
          Credibility from people who have <em>seen the work.</em>
        </h2>

        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <article className="testimonial-card" key={item.name}>
              <p>“{item.text}”</p>
              <h3>{item.name}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="credibility-strip">
        <span>THE CRIMSON PR</span>
        <span>ECHOOO AI</span>
        <span>FLINT GLOBAL</span>
        <span>ERASMUS MUNDUS</span>
        <span>AI FOUNDER REVIEW</span>
        <span>SUNO FM</span>
      </section>

      <section id="contact" className="cta-section">
        <h2>
          Let&apos;s build something <em>worth talking about.</em>
        </h2>

        <p>
          I&apos;m open to collaborations, advisory conversations, and the right
          full-time opportunities. If you&apos;re building something ambitious
          and need someone who can actually make it happen, let&apos;s talk.
        </p>

        <div className="cta-row">
          <a className="btn-white" href={`mailto:${email}`}>
            Say hello
          </a>
          <Link className="btn-outline-white" href="/contact">
            Contact details
          </Link>
        </div>
      </section>

      <KisaFooter />
    </main>
  );
}