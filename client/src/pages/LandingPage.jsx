
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Globe2,
  MapPin,
  ShieldCheck,
  Zap,
  Users,
  Menu,
  X,
  Radio,
  Navigation,
  MessageCircle,
} from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "Local awareness",
    description:
      "Discover traffic, flooding, power outages, events and other updates happening around you.",
  },
  {
    icon: Globe2,
    title: "Global information",
    description:
      "Access information from open data sources around the world, not just reports from other users.",
  },
  {
    icon: ShieldCheck,
    title: "Community verification",
    description:
      "Help the community identify reliable information through confirmations and reports.",
  },
  {
    icon: Zap,
    title: "Timely updates",
    description:
      "Find relevant information while it still matters, with location-aware and time-sensitive updates.",
  },
];

const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "Explore the map and find information about what's happening around your location.",
    icon: Navigation,
  },
  {
    number: "02",
    title: "Contribute",
    description:
      "Share useful updates and help others stay informed about their surroundings.",
    icon: MessageCircle,
  },
  {
    number: "03",
    title: "Verify",
    description:
      "Confirm information and help the community distinguish useful reports.",
    icon: ShieldCheck,
  },
];

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="landing-page">
      <nav className="landing-nav">
        <Link to="/" className="landing-logo" onClick={closeMenu}>
          <span className="logo-mark">
            <Globe2 size={23} />
          </span>
          <span>proxify<span className="logo-period">.</span></span>
        </Link>

        <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          <a href="#features" onClick={closeMenu}>Features</a>
          <a href="#how-it-works" onClick={closeMenu}>How it works</a>
          <a href="#about" onClick={closeMenu}>About</a>

          <div className="mobile-nav-actions">
            <Link to="/app" className="nav-login" onClick={closeMenu}>
              Explore map
            </Link>
            <Link to="/app" className="nav-cta" onClick={closeMenu}>
              Get started <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="desktop-nav-actions">
          <Link to="/app" className="nav-login">Explore map</Link>
          <Link to="/app" className="nav-cta">
            Get started <ArrowRight size={16} />
          </Link>
        </div>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="eyebrow-dot" />
            THE WORLD, IN REAL TIME
          </div>

          <h1>
            Know what's
            <br />
            happening <span>around you.</span>
          </h1>

          <p className="hero-description">
            From traffic and weather disruptions to local events and
            important updates. Discover what's happening around the
            world, powered by global data and community contributions.
          </p>

          <div className="hero-actions">
            <Link to="/app" className="hero-primary-button">
              Explore the map <ArrowRight size={18} />
            </Link>
            <a href="#how-it-works" className="hero-secondary-button">
              Discover Proxify
            </a>
          </div>

          <div className="hero-trust">
            <div className="trust-icon">
              <Globe2 size={17} />
            </div>
            <span>Global data. Local awareness. Community powered.</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-glow" />
          <div className="map-window">
            <div className="map-window-top">
              <div className="map-window-title">
                <Radio size={15} />
                <span>GLOBAL OVERVIEW</span>
              </div>
              <span className="map-live-indicator">
                <span /> DATA EXPLORER
              </span>
            </div>

            <div className="map-art">
              <div className="map-grid" />
              <div className="map-orbit orbit-one" />
              <div className="map-orbit orbit-two" />
              <div className="map-orbit orbit-three" />

              <div className="map-pin pin-one"><span /></div>
              <div className="map-pin pin-two"><span /></div>
              <div className="map-pin pin-three"><span /></div>
              <div className="map-pin pin-four"><span /></div>
              <div className="map-pin pin-five"><span /></div>

              <div className="map-location location-one">
                <span className="location-dot" />
                Global events
              </div>
              <div className="map-location location-two">
                <span className="location-dot orange-dot" />
                Community updates
              </div>

              <div className="map-center">
                <Globe2 size={56} strokeWidth={1} />
              </div>
            </div>

            <div className="map-window-bottom">
              <div>
                <span className="map-bottom-label">YOUR WORLD</span>
                <strong>One connected view.</strong>
              </div>
              <Globe2 size={23} />
            </div>
          </div>

          <div className="floating-card floating-card-top">
            <span className="floating-icon blue-icon"><MapPin size={17} /></span>
            <div>
              <strong>Location aware</strong>
              <span>Information around you</span>
            </div>
          </div>

          <div className="floating-card floating-card-bottom">
            <span className="floating-icon green-icon"><ShieldCheck size={17} /></span>
            <div>
              <strong>Community powered</strong>
              <span>Built on shared information</span>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="section-heading">
          <span className="section-eyebrow">WHY PROXIFY</span>
          <h2>Information that brings the world closer.</h2>
          <p>
            Everything happening around you, organized in one place.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article className="feature-card" key={feature.title}>
                <div className="feature-icon">
                  <Icon size={22} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="how-intro">
          <span className="section-eyebrow">HOW IT WORKS</span>
          <h2>Three steps.<br />A better-informed world.</h2>
          <p>
            Proxify combines external information with the knowledge
            of people on the ground to create a more useful picture
            of what's happening.
          </p>
        </div>

        <div className="steps-list">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article className="step-card" key={step.number}>
                <span className="step-number">{step.number}</span>
                <div className="step-icon">
                  <Icon size={21} />
                </div>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-content">
          <span className="section-eyebrow">A CONNECTED WORLD</span>
          <h2>The world is full of information. Let's make it useful.</h2>
          <p>
            Proxify aims to connect open global data and local
            community knowledge, making important information
            easier to discover, understand and share.
          </p>
          <Link to="/app" className="about-link">
            Explore Proxify <ArrowRight size={17} />
          </Link>
        </div>
        <div className="about-graphic">
          <Globe2 size={150} strokeWidth={0.7} />
          <span className="about-orbit about-orbit-one" />
          <span className="about-orbit about-orbit-two" />
        </div>
      </section>

      <section className="final-cta">
        <div>
          <span className="section-eyebrow">STAY INFORMED</span>
          <h2>What's happening around you?</h2>
          <p>Start exploring the world with Proxify.</p>
        </div>
        <Link to="/app" className="hero-primary-button">
          Explore the map <ArrowRight size={18} />
        </Link>
      </section>

      <footer className="landing-footer">
        <Link to="/" className="landing-logo">
          <span className="logo-mark"><Globe2 size={21} /></span>
          <span>proxify<span className="logo-period">.</span></span>
        </Link>
        <p>Global awareness, powered by everyone.</p>
        <span>© {new Date().getFullYear()} Proxify</span>
      </footer>
    </main>
  );
}
