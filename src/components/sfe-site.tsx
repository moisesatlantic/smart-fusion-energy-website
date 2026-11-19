import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight, Image, Video, Plus, MapPin } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";
import { navigation, copy, machines, news, entries } from "@/lib/sfe-content";

export function MediaSpace({
  label,
  kind = "image",
  className = "",
}: {
  label: string;
  kind?: "image" | "video" | "model";
  className?: string;
}) {
  return (
    <div className={`media-space ${className}`} role="img" aria-label={`Reserved space: ${label}`}>
      <span className="media-corner corner-a" />
      <span className="media-corner corner-b" />
      <span className="media-center">
        {kind === "video" ? (
          <Video size={24} />
        ) : kind === "model" ? (
          <Plus size={32} />
        ) : (
          <Image size={24} />
        )}
      </span>
      <span className="media-label">{label}</span>
      <span className="media-note">
        {kind === "video"
          ? "40 SEC · LOOP"
          : kind === "model"
            ? "3D MODEL · RESERVED"
            : "VISUAL ASSET · RESERVED"}
      </span>
    </div>
  );
}
export function Action({
  to,
  children,
}: {
  to: (typeof navigation)[number]["path"] | "/";
  children: ReactNode;
}) {
  return (
    <Button variant="editorial" asChild>
      <Link to={to}>
        {children}
        <ArrowUpRight size={18} />
      </Link>
    </Button>
  );
}
function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Smart Fusion Energy home">
      <span className="logo-space" aria-label="Reserved logo space">
        <Plus size={19} />
      </span>
      <span>
        Smart Fusion<span className="brand-second">Energy</span>
      </span>
    </Link>
  );
}
export function SiteLayout({ children }: { children: ReactNode }) {
  const location = useLocation();
  return (
    <div className="sfe-site">
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <nav aria-label="Main navigation">
            {navigation.map((item) => (
              <Button key={item.path} variant="navigation" asChild>
                <Link
                  to={item.path}
                  aria-current={location.pathname === item.path ? "page" : undefined}
                >
                  {item.name}
                  {item.name === "Contact" && <ArrowUpRight size={15} />}
                </Link>
              </Button>
            ))}
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <section className="join-band">
        <div className="container">
          <span className="eyebrow">BUILD WHAT COMES NEXT</span>
          <div className="join-line">
            <h2>Fusion needs great minds.</h2>
            <Action to="/careers">We're hiring. Join our team</Action>
          </div>
        </div>
      </section>
      <footer className="site-footer">
        <div className="container footer-top">
          <div>
            <Brand />
            <p>
              Born in Seville.
              <br />
              Built for a new energy future.
            </p>
          </div>
          <div className="footer-navigation">
            {navigation.map((item) => (
              <Link key={item.path} to={item.path}>
                {item.name}
                <ArrowUpRight size={13} />
              </Link>
            ))}
          </div>
          <div className="footer-address">
            <span className="eyebrow">OUR HOME</span>
            <p>
              CIU3A, University of Seville
              <br />
              Seville, Spain
            </p>
            <span className="pending">Company and address details pending</span>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getUTCFullYear()} Smart Fusion Energy</span>
          <div>
            <Link to="/legal" hash="notice">
              Legal notice
            </Link>
            <Link to="/legal" hash="privacy">
              Privacy policy
            </Link>
            <Link to="/legal" hash="cookies">
              Cookie policy
            </Link>
            <span className="pending">LinkedIn · pending</span>
          </div>
          <span className="footer-signature">FROM PHYSICS TO POWER</span>
        </div>
      </footer>
    </div>
  );
}
export function SectionHeading({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{label}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}
function MachineCards() {
  return (
    <div className="machine-grid">
      {machines.map((machine) => (
        <Link
          to="/our-machines"
          hash={machine.name.toLowerCase()}
          className="machine-card"
          key={machine.name}
        >
          <div className="machine-top">
            <span className="mono">{machine.phase} /</span>
            <span className={`machine-status ${machine.phase === "01" ? "operating" : ""}`}>
              {machine.status}
            </span>
          </div>
          <MediaSpace label={`${machine.name} · machine render`} />
          <div className="machine-title">
            <h3>{machine.name}</h3>
            <ArrowUpRight size={23} />
          </div>
          <span className="machine-purpose">{machine.purpose}</span>
          <p>{machine.text}</p>
        </Link>
      ))}
    </div>
  );
}
export function HomePage() {
  return (
    <SiteLayout>
      <section className="home-hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="container hero-content">
          <div className="hero-topline">
            <span className="eyebrow">SMART FUSION ENERGY</span>
            <span className="hero-location">UNIVERSITY OF SEVILLE · SPAIN</span>
          </div>
          <h1>
            Making fusion energy
            <br />a <span>commercial reality.</span>
          </h1>
          <p className="hero-subtitle">{copy("Home", "Hero", "SUBHEADLINE")}</p>
          <Button variant="brand" size="lg" asChild>
            <Link to="/careers">
              We're hiring, join our team
              <ArrowUpRight />
            </Link>
          </Button>
          <p className="hero-introduction">{copy("Home", "Hero", "PARAGRAPH")}</p>
          <div className="hero-reservation">
            <Video size={16} />
            <span>HERO FILM</span>
            <span className="reservation-divider" />
            <span>3D VIDEO · 40 SEC LOOP · RESERVED</span>
          </div>
          <div className="hero-bottom">
            <div className="hero-origin">
              <span className="status-dot" />
              From physics to power.
            </div>
            <a href="#vision" className="scroll-link">
              Explore our vision <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
      <section id="vision" className="section vision-section">
        <div className="container vision-grid">
          <div>
            <SectionHeading
              label="01 / OUR VISION"
              title="The most promising roadmap to commercial fusion energy."
            />
            <p>{copy("Home", "Our vision", "PARAGRAPH")}</p>
            <Action to="/about">Learn more about us</Action>
          </div>
          <div>
            <MediaSpace
              label="Our team · University of Seville laboratory"
              className="vision-media"
            />
            <div className="media-caption">
              <span>SCIENTIFIC FOUNDATIONS. ENGINEERING AMBITION.</span>
              <span>01 — SFE</span>
            </div>
          </div>
        </div>
        <div className="container foundation-strip">
          <span>
            PROVEN FOUNDATIONS.
            <br />
            FOCUSED INNOVATION.
          </span>
          <div>
            <span className="small-number">01</span>Negative triangularity
          </div>
          <div>
            <span className="small-number">02</span>Compact spherical design
          </div>
          <div>
            <span className="small-number">03</span>HTS magnets
          </div>
        </div>
      </section>
      <section className="section alternate">
        <div className="container">
          <div className="heading-with-action">
            <SectionHeading label="02 / OUR MACHINES" title="Three steps. One roadmap.">
              {copy("Home", "Our machines", "INTRO")}
            </SectionHeading>
            <Action to="/our-machines">Explore our machines</Action>
          </div>
          <MachineCards />
        </div>
      </section>
      <section className="section ecosystem">
        <div className="container">
          <div className="ecosystem-grid">
            <SectionHeading
              label="03 / FUSION ECOSYSTEM"
              title="Extraordinary science. Shared ambition."
            />
            <div>
              <p>{copy("Home", "Fusion ecosystem", "PARAGRAPH")}</p>
              <Action to="/careers">Help us make fusion a commercial reality</Action>
            </div>
          </div>
          <div className="partners">
            <span>
              ROOTED IN RESEARCH.
              <br />
              CONNECTED TO INDUSTRY.
            </span>
            <div>
              University of Seville<span>PARTNER LOGO · RESERVED</span>
            </div>
            <div>
              Princeton Plasma
              <br />
              Physics Laboratory<span>PARTNER LOGO · RESERVED</span>
            </div>
            <div className="partner-pending">
              Industrial partners<span>TO BE CONFIRMED</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section alternate">
        <div className="container">
          <div className="heading-with-action">
            <SectionHeading label="04 / OUR PROGRESS" title="Moving fusion forward." />
            <Action to="/news">View all news</Action>
          </div>
          <div className="news-grid">
            {news.map((item, i) => (
              <Link to="/news" hash={`update-${i}`} key={item.title} className="news-card">
                <MediaSpace label="News image" />
                <div className="news-meta">
                  <span>{item.category}</span>
                  <span>Date pending</span>
                </div>
                <h3>{item.title}</h3>
                <ArrowUpRight size={19} />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
function PageIntro({ label, title, text }: { label: string; title: string; text?: string }) {
  return (
    <section className="page-intro container">
      <span className="eyebrow">{label}</span>
      <h1>{title}</h1>
      {text && <p>{text}</p>}
    </section>
  );
}
function Feature({
  label,
  title,
  text,
  media,
  reverse = false,
}: {
  label: string;
  title: string;
  text: string;
  media: string;
  reverse?: boolean;
}) {
  return (
    <section className={`section feature-section ${reverse ? "alternate" : ""}`}>
      <div className={`container feature-grid ${reverse ? "reverse" : ""}`}>
        <div>
          <SectionHeading label={label} title={title} />
          <p>{text}</p>
        </div>
        <MediaSpace label={media} />
      </div>
    </section>
  );
}
export function TechnologyPage() {
  return (
    <SiteLayout>
      <PageIntro
        label="OUR TECHNOLOGY"
        title="What are we building?"
        text={copy("Technology", "Intro", "PARAGRAPH")}
      />
      <div className="container">
        <MediaSpace label="Tokamak technology · overview render" className="wide-media" />
      </div>
      {["Negative triangularity", "Compact by design", "HTS magnets"].map((section, i) => (
        <Feature
          key={section}
          label={`0${i + 1} / ${section.toUpperCase()}`}
          title={copy("Technology", section, "TITLE")}
          text={copy("Technology", section, "TEXT")}
          media={
            [
              "Plasma cross-section · negative triangularity",
              "Spherical tokamak · cutaway render",
              "HTS magnet · detail render",
            ][i] ?? "Technology detail"
          }
          reverse={i % 2 === 0}
        />
      ))}
      <Feature
        label="04 / EXPERIMENTAL FOUNDATIONS"
        title="Proven on SMART."
        text={copy("Technology", "Proven on SMART", "TEXT")}
        media="SMART · laboratory photo or video"
      />
      <Feature
        label="05 / INTEGRATED ENGINEERING"
        title="From physics to engineering."
        text={copy("Technology", "From physics to engineering", "TEXT")}
        media="Engineering · CAD and simulation"
        reverse
      />
      <section className="section container">
        <SectionHeading label="OUR ROADMAP" title="From the laboratory to commercial power." />
        <MachineCards />
      </section>
    </SiteLayout>
  );
}
export function MachinesPage() {
  const [view, setView] = useState("Exterior");
  return (
    <SiteLayout>
      <PageIntro
        label="OUR MACHINES"
        title="Three steps. One roadmap."
        text={copy("Home", "Our machines", "INTRO")}
      />
      <section className="container model-section">
        <div className="model-toolbar">
          <span className="eyebrow">MACHINE EXPLORER</span>
          <div role="group" aria-label="Model view">
            {["Exterior", "Exploded view", "Cross-section", "Plasma"].map((state) => (
              <Button
                key={state}
                variant={view === state ? "brand" : "navigation"}
                aria-pressed={view === state}
                onClick={() => setView(state)}
              >
                {state}
              </Button>
            ))}
          </div>
        </div>
        <MediaSpace label={`SMART · ${view.toLowerCase()}`} kind="model" className="model-space" />
        <p className="pending model-disclaimer">Interactive model pending · {view} view reserved</p>
      </section>
      {machines.map((machine, i) => (
        <section
          id={machine.name.toLowerCase()}
          key={machine.name}
          className={`section feature-section ${i % 2 === 0 ? "alternate" : ""}`}
        >
          <div className={`container feature-grid ${i % 2 === 1 ? "reverse" : ""}`}>
            <div>
              <SectionHeading
                label={`${machine.phase} / ${machine.status.toUpperCase()}`}
                title={copy("Our Machines", machine.name, "HEADLINE")}
              />
              <p>{copy("Our Machines", machine.name, "TEXT")}</p>
              {i === 0 ? (
                <div className="machine-figures">
                  {["Major radius", "Toroidal field", "Plasma current", "Pulse length"].map(
                    (figure) => (
                      <div key={figure}>
                        <span>{figure}</span>
                        <strong>—</strong>
                        <small>Pending confirmation</small>
                      </div>
                    ),
                  )}
                </div>
              ) : (
                <p className="pending">
                  Technical figures, timeline and site pending confirmation.
                </p>
              )}
            </div>
            <MediaSpace
              label={`${machine.name} · ${i === 0 ? "tokamak photograph" : "machine render"}`}
            />
          </div>
        </section>
      ))}
    </SiteLayout>
  );
}
export function AboutPage() {
  const milestones = [
    "Design of SMART begins at the University of Seville, with PPPL",
    "SMART first plasma",
    "SMART Fusion Energy is founded as a spin-off of the University of Seville",
    "BRIGHT conceptual design",
    "BRIGHT first plasma",
    "eBRIGHT",
  ];
  return (
    <SiteLayout>
      <PageIntro
        label="ABOUT SMART FUSION ENERGY"
        title="From scientific ambition to engineering reality."
        text={copy("About", "Our progress so far", "INTRO")}
      />
      <section className="section alternate">
        <div className="container">
          <SectionHeading label="OUR PROGRESS" title="Our progress so far." />
          <div className="timeline">
            {milestones.map((milestone, i) => (
              <div key={milestone}>
                <span className="small-number">0{i + 1}</span>
                <span className="pending">Date pending</span>
                <h3>{milestone}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Feature
        label="OUR TEAM"
        title="Great minds. Real machines."
        text={copy("About", "Our team", "TEXT")}
        media="Our team · group photograph in the laboratory"
      />
      <section className="section container">
        <SectionHeading label="LEADERSHIP" title="Science-led. Future-focused." />
        <div className="leadership-grid">
          {[
            ["Prof. Manuel García Muñoz", "Co-Founder and CEO"],
            ["Prof. Eleonora Viezzer", "Co-Founder and CTO"],
          ].map(([name, role]) => (
            <div key={name}>
              <MediaSpace label={`${name} · portrait`} className="portrait-media" />
              <h3>{name}</h3>
              <p>{role}</p>
              <span className="pending">Biography and LinkedIn pending</span>
            </div>
          ))}
        </div>
      </section>
      <section className="section alternate container-band">
        <div className="container">
          <SectionHeading label="OUR PARTNERS" title="A foundation of collaboration." />
          <p className="long-copy">{copy("About", "Our partners", "TEXT")}</p>
        </div>
      </section>
      <Feature
        label="OUR LOCATION"
        title="Seville, Spain."
        text={copy("About", "Our location", "TEXT")}
        media="CIU3A · building and aerial photograph"
      />
      <section className="section alternate">
        <div className="container faq-grid">
          <SectionHeading label="FAQ" title="A closer look at fusion." />
          <div className="faq-list">
            {entries("About", "FAQ").map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question.toLowerCase().replace(/^./, (s) => s.toUpperCase())}
                  <Plus size={20} />
                </summary>
                <p>
                  {answer.length
                    ? answer.join(" ").replace(/\*\*/g, "")
                    : "Answer pending technical confirmation."}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
export function CareersPage() {
  return (
    <SiteLayout>
      <PageIntro
        label="CAREERS"
        title="Build the future. Make it real."
        text={copy("Careers", "Why join us", "TEXT")}
      />
      <div className="container">
        <MediaSpace label="Life at SFE · team working on SMART" className="wide-media" />
      </div>
      <section className="section alternate">
        <div className="container">
          <SectionHeading label="OUR TEAMS" title="Different disciplines. One ambition." />
          <div className="team-areas">
            {copy("Careers", "Our teams", "AREAS")
              .split(" - ")
              .map((area, i) => (
                <div key={area}>
                  <span className="small-number">0{i + 1}</span>
                  <h3>{area.replace(/^- /, "").split(":")[0]}</h3>
                  <p>{area.split(":").slice(1).join(":")}</p>
                </div>
              ))}
          </div>
        </div>
      </section>
      <section className="section container">
        <SectionHeading label="HOW WE WORK" title="Progress with purpose." />
        <div className="values-list">
          {entries("Careers", "How we work").map(([title, text]) => (
            <div key={title}>
              <span className="small-number">{title.slice(0, 2)}</span>
              <h3>
                {title
                  .slice(3)
                  .toLowerCase()
                  .replace(/^./, (s) => s.toUpperCase())}
              </h3>
              <p>{text.join(" ")}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="section alternate">
        <div className="container openings">
          <div>
            <SectionHeading label="OPEN POSITIONS" title="Your next chapter starts here." />
            <p>{copy("Careers", "Open positions", "TEXT")}</p>
            <p className="pending">Recruitment email pending confirmation.</p>
          </div>
          <div className="empty-positions">
            <Plus size={32} />
            <h3>New opportunities coming soon.</h3>
            <p>No open positions published yet.</p>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
export function NewsPage() {
  const [filter, setFilter] = useState("All");
  const [opened, setOpened] = useState<number | null>(null);
  return (
    <SiteLayout>
      <PageIntro label="NEWS & INSIGHTS" title="SMART Fusion Energy updates" />
      <section className="container news-list-section">
        <div className="news-filters" role="group" aria-label="News category">
          {["All", "News", "Technology", "Partnerships", "Events", "Team"].map((category) => (
            <Button
              key={category}
              variant={filter === category ? "brand" : "navigation"}
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
            </Button>
          ))}
        </div>
        <div className="news-grid news-page-grid">
          {news.map((item, i) =>
            filter === "All" || filter === item.category ? (
              <article className="news-card" id={`update-${i}`} key={item.title}>
                <MediaSpace label="Editorial photograph" />
                <div className="news-meta">
                  <span>{item.category}</span>
                  <span>Date pending</span>
                </div>
                <h3>{item.title}</h3>
                <Button
                  variant="editorial"
                  aria-expanded={opened === i}
                  onClick={() => setOpened(opened === i ? null : i)}
                >
                  {opened === i ? "Close update" : "Read update"}
                  <ArrowUpRight size={18} />
                </Button>
                {opened === i && (
                  <div className="article-excerpt">
                    <p>{item.text}</p>
                    <span className="pending">
                      Provisional launch content · publication date pending
                    </span>
                  </div>
                )}
              </article>
            ) : null,
          )}
        </div>
        {filter === "Events" && (
          <div className="empty-news">
            <h2>No events published yet.</h2>
          </div>
        )}
      </section>
    </SiteLayout>
  );
}
export function ContactPage() {
  return (
    <SiteLayout>
      <PageIntro label="CONTACT" title="Get in touch." />
      <section className="section container contact-grid">
        <div>
          <div className="contact-item">
            <span className="eyebrow">GENERAL INQUIRIES</span>
            <h2>Let's move fusion forward.</h2>
            <span className="pending">Contact email pending confirmation</span>
          </div>
          <div className="contact-item">
            <span className="eyebrow">MEDIA INQUIRIES</span>
            <h2>Our story. Your questions.</h2>
            <span className="pending">Press email pending confirmation</span>
          </div>
          <div className="contact-item">
            <span className="eyebrow">FIND US</span>
            <p>
              <MapPin size={18} />
              CIU3A, University of Seville
              <br />
              Seville, Spain
            </p>
            <span className="pending">Full address pending confirmation</span>
          </div>
        </div>
        <MediaSpace label="CIU3A · headquarters photograph" className="contact-media" />
      </section>
    </SiteLayout>
  );
}
export function LegalPage() {
  return (
    <SiteLayout>
      <PageIntro label="LEGAL INFORMATION" title="Legal & privacy." />
      {[
        ["notice", "Legal notice"],
        ["privacy", "Privacy policy"],
        ["cookies", "Cookie policy"],
      ].map(([id, title]) => (
        <section className="container legal-section" id={id} key={id}>
          <h2>{title}</h2>
          <p>Final legal text will be supplied by SMART Fusion Energy before publication.</p>
          <span className="pending">Content pending · phase 3</span>
        </section>
      ))}
    </SiteLayout>
  );
}
