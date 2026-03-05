import { useActionData } from "react-router";
import { useRef, useEffect, useState } from "react";
import ContactForm from "~/components/ContactForm";

export default function Home() {
  const actionData = useActionData();
  const formRef = useRef<HTMLFormElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (actionData?.success) {
      formRef.current?.reset();
    }
  }, [actionData]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* NAV */}
      <nav className={`nav${scrolled ? " scrolled" : ""}`}>
        <a href="/" className="nav-logo">
          Nova The Collective
        </a>
        <ul className="nav-links">
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#occasions">Occasions</a>
          </li>
          <li>
            <a href="#contact" className="nav-cta">
              Book Now
            </a>
          </li>
        </ul>
      </nav>

      {/* HERO */}
      <header className="hero">
        <div className="hero-bg" />
        <div className="hero-grid" />
        <div className="hero-noise" />

        <p className="hero-tagline">Professional Live Music</p>
        <h1 className="hero-title">
          Nova The<span>Collective</span>
        </h1>
        <p className="hero-sub">
          World-class musicians bringing exceptional live performances to
          weddings, corporate events, and private occasions across the UK.
        </p>
        <div className="hero-actions">
          <a href="#contact" className="btn-primary">
            Book Your Event
          </a>
          <a href="#about" className="btn-ghost">
            <span>Discover More</span>
            <span>↓</span>
          </a>
        </div>

        <div className="hero-scroll">Scroll</div>
      </header>

      {/* MARQUEE */}
      <div className="marquee-wrap">
        <div className="marquee-track">
          {[...Array(2)].map((_, i) => (
            <span key={i}>
              <span>Weddings</span>
              <span className="dot"> · </span>
              <span>Corporate Events</span>
              <span className="dot"> · </span>
              <span>Private Parties</span>
              <span className="dot"> · </span>
              <span>Gigs &amp; Festivals</span>
              <span className="dot"> · </span>
              <span>Award Ceremonies</span>
              <span className="dot"> · </span>
              <span>Charity Events</span>
              <span className="dot"> · </span>
              <span>Product Launches</span>
              <span className="dot"> · </span>
            </span>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" className="about">
        <div>
          <p className="about-label">The Band</p>
          <h2 className="about-heading">
            Exceptional musicians.
            <br />
            <em>Unforgettable</em> moments.
          </h2>
          <p className="about-body">
            Nova The Collective are a group of highly accomplished professional
            musicians with years of experience performing at the UK's most
            prestigious venues and events. From intimate weddings to grand
            corporate galas, we bring energy, elegance, and musicianship that
            elevates every occasion.
          </p>
          <p className="about-body">
            Our setlists are crafted to perfectly suit your event — from
            timeless classics to contemporary hits — ensuring your guests are
            dancing from first song to last.
          </p>
          <div className="about-stats">
            <div>
              <div className="stat-number">200+</div>
              <div className="stat-label">Events Performed</div>
            </div>
            <div>
              <div className="stat-number">6</div>
              <div className="stat-label">Piece Line-up</div>
            </div>
            <div>
              <div className="stat-number">5★</div>
              <div className="stat-label">Rated Reviews</div>
            </div>
          </div>
        </div>

        <div className="about-visual">
          <div className="about-card">
            <p className="about-card-quote">
              "They read the room like no other band we've seen — the energy
              they created was absolutely electric."
            </p>
            <p className="about-card-attr">— Recent Wedding Client</p>
          </div>
          <div className="services-grid" style={{ marginTop: "1px" }}>
            {[
              "Weddings",
              "Corporate Events",
              "Private Parties",
              "Gigs & Festivals",
            ].map((s) => (
              <div className="service-item" key={s}>
                <div className="service-icon" />
                <span className="service-name">{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* OCCASIONS */}
      <section
        id="occasions"
        className="occasions"
        style={{ paddingTop: "6rem" }}
      >
        <div className="section-header">
          <div>
            <p className="section-label">What We Do</p>
            <h2 className="section-title">Every Occasion, Elevated</h2>
          </div>
        </div>
        <div className="occasion-cards">
          {[
            {
              name: "Weddings",
              desc: "Your perfect day deserves perfect music. We tailor every set to your story, from the ceremony to the final dance.",
            },
            {
              name: "Corporate Events",
              desc: "Impress clients and reward your team with a live performance that sets the tone for a truly exceptional evening.",
            },
            {
              name: "Private Parties",
              desc: "Whether an intimate gathering or a landmark birthday, we bring the same professionalism and passion to every event.",
            },
            {
              name: "Gigs & Festivals",
              desc: "High-energy performances that captivate audiences. Nova The Collective bring the full show wherever the stage may be.",
            },
          ].map((o, i) => (
            <div className="occasion-card" key={o.name}>
              <div className="occasion-number">0{i + 1}</div>
              <h3 className="occasion-name">{o.name}</h3>
              <p className="occasion-desc">{o.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact-section">
        <div className="contact-inner">
          <div className="contact-left">
            <p className="about-label">Get In Touch</p>
            <h2 className="about-heading">
              Let's make your
              <br />
              event <em>extraordinary</em>
            </h2>
            <p className="contact-intro">
              Ready to bring Nova The Collective to your event? We'd love to
              hear about what you have planned. Fill in your details and we'll
              be in touch to discuss how we can make it unforgettable.
            </p>
            <div className="contact-details">
              <div className="contact-detail">
                <span className="detail-label">Instagram</span>
                <span className="detail-value">@novathecollective</span>
              </div>
              <div className="contact-detail">
                <span className="detail-label">Based in</span>
                <span className="detail-value">United Kingdom</span>
              </div>
              <div className="contact-detail">
                <span className="detail-label">Available for</span>
                <span className="detail-value">
                  UK-wide & International Events
                </span>
              </div>
            </div>
          </div>
          <div>
            <ContactForm actionData={actionData} ref={formRef} />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <span className="footer-logo">Nova The Collective</span>
        <span className="footer-copy">
          © {new Date().getFullYear()} Nova The Collective
        </span>
        <div className="footer-social">
          <a
            href="https://www.instagram.com/novathecollective/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
        </div>
      </footer>
    </>
  );
}

import type { ActionFunctionArgs } from "react-router";

export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const formEntry = Object.fromEntries(formData);

  const payload = {
    fields: [
      { name: "firstname", value: formEntry.firstname },
      { name: "email", value: formEntry.email },
      { name: "message", value: formEntry.message },
    ],
  };

  try {
    const response = await fetch(
      `https://api.hsforms.com/submissions/v3/integration/submit/146967651/7de42ad1-52ab-4c95-911b-293951b8a8e4`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return { success: false, status: response.status, error: errorData };
    }

    const data = await response.json();
    return { success: true, data };
  } catch (err: any) {
    return {
      success: false,
      status: 500,
      error: err.message || "Unexpected error",
    };
  }
}
