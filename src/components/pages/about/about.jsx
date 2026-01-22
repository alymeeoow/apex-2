import React, { useEffect, useMemo, useRef, useState } from "react";
import "../../../assets/styles/about.css";

export default function About() {
  const [pageReady, setPageReady] = useState(false);


  const revealRefs = useRef(new Map());

  const revealIds = useMemo(
    () => ["about-hero", "about-section-1", "about-section-2", "about-section-3"],
    []
  );

  useEffect(() => {
    setPageReady(false);
    const raf = requestAnimationFrame(() => setPageReady(true));
    return () => cancelAnimationFrame(raf);
  }, []);


  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

   
    if (prefersReduced) {
      revealIds.forEach((id) => {
        const el = revealRefs.current.get(id);
        if (el) el.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.16,
        rootMargin: "0px 0px -12% 0px",
      }
    );

    revealIds.forEach((id) => {
      const el = revealRefs.current.get(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [revealIds]);

  const AboutSection1Image =
    "https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?auto=format&fit=crop&w=1600&q=80";

  const AboutSection2Image =
    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1600&q=80";

  const EileenInWhite =
    "https://images.unsplash.com/photo-1522071901873-411886a10004?auto=format&fit=crop&w=1600&q=80";

  return (
    <main className={`about-page ${pageReady ? "is-ready" : ""}`}>
      {/* ABOUT HEADER */}
      <section
        id="about"
        className="about-hero about-reveal"
        ref={(node) => {
          if (node) revealRefs.current.set("about-hero", node);
          else revealRefs.current.delete("about-hero");
        }}
        style={{ ["--reveal-delay"]: "0ms" }}
      >
        <div className="about-shell">
          <div className="about-heroInner about-heroAnimate">
            <p className="about-heroEyebrow">About</p>
            <h1 className="about-heroTitle">About Eileen</h1>
            <p className="about-heroSub">
              An overview of Eileen’s work, community leadership, and industry impact.
            </p>
          </div>
        </div>
      </section>

  
      <section
        id="about-section-1"
        className="about-section about-reveal"
        ref={(node) => {
          if (node) revealRefs.current.set("about-section-1", node);
          else revealRefs.current.delete("about-section-1");
        }}
        style={{ ["--reveal-delay"]: "90ms" }}
      >
        <div className="about-shell">
          <div className="about-grid">
            <aside className="about-left">
              <div className="about-leftFlow">
                <div className="about-leftStack">
                  <div className="about-mediaCard">
                    <div className="about-image">
                      <img
                        src={AboutSection1Image}
                        alt="Leadership and collaboration"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  <div className="about-infoCard">
                    <div className="about-infoTitle">A Snippet of the Work</div>

                    <div className="about-chipGrid">
                      <span className="about-chip">Education Programs</span>
                      <span className="about-chip">Executive Advisory</span>
                      <span className="about-chip">Workforce Development</span>
                      <span className="about-chip">Strategy + Alignment</span>
                    </div>
                  </div>
                </div>

                <p className="about-quote">
                  I watch Eileen pivot every day as her clients’ needs shift. Like the
                  transportation and logistics industry, she ebbs and flows to ensure she
                  does everything in her power to help clients succeed. She reads every
                  morning and every night, constantly challenging herself to learn, emulate,
                  and grow.
                </p>
              </div>
            </aside>

            <div className="about-right">
              <div className="about-rail">
                <h2 className="about-title">A Snippet of the Work</h2>

                <p className="about-lead">Here is a snip from another submission about me:</p>

                <div className="about-card">
                  <h3 className="about-cardTitle">Her day-to-day responsibilities include:</h3>

                  <ul className="about-list">
                    <li>
                      Designing and executing multi-track education programs for sales leaders,
                      marketing leaders, practitioners, and company executives
                    </li>
                    <li>
                      Advising logistics organizations on go-to-market strategy, organizational
                      design, training frameworks, and change management
                    </li>
                    <li>
                      Leading curriculum development for industry education partners, including
                      TIA, Women in Trucking, IWLA, and enterprise logistics firms
                    </li>
                    <li>
                      Consulting with executive leadership teams to solve challenges related to
                      revenue growth, team performance, burnout, and alignment
                    </li>
                    <li>
                      Facilitating workshops, keynotes, and executive roundtables on leadership,
                      negotiation, AI adoption, and modern supply chain strategy
                    </li>
                    <li>
                      Building community-driven initiatives that promote mentorship, inclusion,
                      and long-term talent development
                    </li>
                  </ul>
                </div>

                <div className="about-card about-card--accent1">
                  <p>
                    At every level, Eileen’s work is focused on one core mission: helping supply
                    chain organizations and leaders perform better, lead better, and build
                    resilient businesses in a rapidly changing industry.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="about-section-2"
        className="about-section about-alt about-reveal"
        ref={(node) => {
          if (node) revealRefs.current.set("about-section-2", node);
          else revealRefs.current.delete("about-section-2");
        }}
        style={{ ["--reveal-delay"]: "140ms" }}
      >
        <div className="about-shell">
          <div className="about-grid">
            <aside className="about-left">
              <div className="about-leftStack">
                <div className="about-mediaCard">
                  <div className="about-image">
                    <img src={AboutSection2Image} alt="Community leadership" loading="lazy" />
                  </div>
                </div>

                <div className="about-infoCard">
                  <div className="about-infoTitle">Community Leadership</div>

                  <div className="about-miniStats">
                    <div className="about-miniStat">
                      <div className="about-miniNum">10+</div>
                      <div className="about-miniLabel">Community initiatives led</div>
                    </div>

                    <div className="about-miniStat">
                      <div className="about-miniNum">100+</div>
                      <div className="about-miniLabel">Professionals impacted</div>
                    </div>

                    <div className="about-miniStat">
                      <div className="about-miniNum">1</div>
                      <div className="about-miniLabel">Virtual Assistant onboarded</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="about-card about-card--soft">
                <h3 className="about-cardTitle">These engagements helped companies:</h3>
                <ul className="about-list">
                  <li>Improve cross-functional communication</li>
                  <li>Clarify accountability and performance metrics</li>
                  <li>Reduce burnout through workflow redesign</li>
                  <li>Increase revenue efficiency without increasing headcount</li>
                </ul>
              </div>

              <div className="about-card about-card--accent3">
                <p>
                  Eileen has also onboarded a full-time Virtual Assistant—an expansion she had not
                  anticipated when launching earlier this year.
                </p>
              </div>
            </aside>

            <div className="about-right">
              <div className="about-rail">
                <h2 className="about-title">Community Building & Inclusive Leadership</h2>

                <div className="about-card about-card--accent2">
                  <p>
                    Eileen is widely recognized as a connector and advocate within the supply
                    chain community. She has championed mentorship programs, scholarship
                    initiatives, and inclusive leadership platforms—particularly for women and
                    emerging leaders in logistics.
                  </p>
                </div>

                <div className="about-statRow">
                  <div className="about-stat">
                    <div className="about-statNum">7</div>
                    <div className="about-statLabel">Industry conferences spoken at in 2025</div>
                  </div>

                  <div className="about-stat">
                    <div className="about-statNum">3</div>
                    <div className="about-statLabel">New mentees this year</div>
                  </div>

                  <div className="about-stat">
                    <div className="about-statNum">10</div>
                    <div className="about-statLabel">Months since Apex Tide launched</div>
                  </div>
                </div>

                <div className="about-card about-card--accent1">
                  <p>
                    The result of Eileen’s leadership is not just stronger programs or better
                    companies—it is a more prepared, more confident, and more connected supply
                    chain workforce.
                  </p>
                </div>

                <div className="about-card">
                  <h3 className="about-cardTitle">Apex Tide Consulting Momentum</h3>

                  <ul className="about-list">
                    <li>5 recurring monthly clients since inception</li>
                    <li>3 long-term technology-focused clients</li>
                    <li>1 active project-based training engagement</li>
                    <li>4 additional clients in the pipeline with no prospecting</li>
                  </ul>

                  <p>
                    Apex Tide has expanded beyond its original goals by partnering with
                    transportation and logistics organizations to deliver leadership, go-to-market,
                    and alignment programs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    
      <section
        id="about-section-3"
        className="about-section about-reveal"
        ref={(node) => {
          if (node) revealRefs.current.set("about-section-3", node);
          else revealRefs.current.delete("about-section-3");
        }}
        style={{ ["--reveal-delay"]: "180ms" }}
      >
        <div className="about-shell">
          <div className="about-grid">
            <aside className="about-left1">
              <div className="about-leftStack">
                <div className="about-mediaCard">
                  <div className="about-image">
                    <img
                      src={EileenInWhite}
                      alt="Industry speaking and thought leadership"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="about-infoCard">
                  <div className="about-infoTitle">
                    Industry Speaking, Curriculum Development & Thought Leadership
                  </div>

                  <div className="about-chipGrid">
                    <span className="about-chip">Leadership</span>
                    <span className="about-chip">Negotiation</span>
                    <span className="about-chip">AI Adoption</span>
                    <span className="about-chip">Future of Work</span>
                  </div>
                </div>
              </div>

              <div className="about-card about-card--soft">
                <p>
                  What is most worth noting about Eileen Dabrowski is her ability to operate
                  simultaneously as a practitioner, strategist, and industry architect and to
                  translate that perspective into action that scales across the supply chain
                  ecosystem.
                </p>

                <p>
                  Unlike many leaders who specialize in a single functional lane, Eileen has spent
                  her career embedded across operations, sales, marketing, technology adoption, and
                  workforce development within transportation and logistics.
                </p>

                <p>
                  Her competitive differentiator is not just thought leadership, but operational
                  fluency. Eileen does not speak in abstractions; she builds systems.
                </p>
              </div>

              <div className="about-card about-card--grid">
                <p>
                  At a time when the supply chain industry is facing margin pressure, talent
                  burnout, and rapid technological change, Eileen brings a rare combination of:
                </p>

                <ul className="about-list">
                  <li>Deep freight and logistics experience</li>
                  <li>Strategic clarity across functions</li>
                  <li>A human-centered approach to leadership and change</li>
                </ul>
              </div>
            </aside>

            <div className="about-right">
              <div className="about-rail">
                <h2 className="about-title">
                  Industry Speaking, Curriculum Development &amp; Thought Leadership
                </h2>

                <p>
                  Eileen has continued to serve as a trusted industry voice through speaking
                  engagements, curriculum development, and advisory roles with national
                  organizations.
                </p>

                <p>
                  She also built and taught a 7-part Carrier Sales course for TIA and is currently
                  in the midst of building a Leadership course for TIA that she will teach next
                  year.
                </p>

                <div className="about-card">
                  <p>
                    Over the next 12 months, Eileen’s focus is on scaling impact without losing
                    depth.
                  </p>

                  <p>Her goals include:</p>

                  <ul className="about-list">
                    <li>Continue to thrive in a difficult market and economy</li>
                    <li>Expanding leadership and certification programs</li>
                    <li>Helping organizations operationalize AI and automation</li>
                    <li>Launching additional mentorship and scholarship initiatives</li>
                    <li>Continuing to elevate marketing, sales, and leadership alignment</li>
                    <li>Strengthening community-driven education models</li>
                    <li>Maintain existing clients and grow their businesses</li>
                    <li>Continue to speak at industry conferences/trade shows</li>
                    <li>Add to her team to allow increased bandwidth</li>
                    <li>Publish thought leadership and white papers</li>
                  </ul>
                </div>

                <div className="about-card about-card--accent">
                  <p>
                    What’s next for Eileen is not simply “more.” It is better systems, better
                    leaders, and a stronger industry, built intentionally and sustainably.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
