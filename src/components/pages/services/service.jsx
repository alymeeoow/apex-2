
import React, { useEffect, useMemo, useRef, useState } from "react";
import "../../../assets/styles/service.css";

import {
  MdMic,
  MdGroups,
  MdPodcasts,
  MdWorkspaces,
  MdOutlineLiveTv,
} from "react-icons/md";

function MiniIcon({ name }) {
  return (
    <svg className="svc-miniIco" viewBox="0 0 24 24" aria-hidden="true">
      {name === "modal" && (
        <>
          <path
            d="M6 16h12"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.75"
          />
          <rect x="6" y="7" width="7" height="7" rx="2" fill="currentColor" opacity="0.18" />
          <rect x="14" y="7" width="4" height="7" rx="2" fill="currentColor" opacity="0.18" />
          <circle cx="9" cy="17" r="1.6" fill="currentColor" opacity="0.9" />
          <circle cx="15.5" cy="17" r="1.6" fill="currentColor" opacity="0.7" />
        </>
      )}

      {name === "process" && (
        <>
          <rect x="6" y="5" width="12" height="14" rx="4" fill="currentColor" opacity="0.18" />
          <path
            d="M9 9h6M9 13h4M9 17h6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.8"
          />
        </>
      )}

      {name === "fractional" && (
        <>
          <circle cx="9" cy="10" r="3" fill="currentColor" opacity="0.18" />
          <rect x="13" y="7" width="5" height="6" rx="2" fill="currentColor" opacity="0.18" />
          <path
            d="M6 17h12"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.8"
          />
        </>
      )}

      {name === "speaking" && (
        <>
          <rect x="4" y="6" width="16" height="10" rx="5" fill="currentColor" opacity="0.18" />
          <path
            d="M8 16c2.2 1.6 5.8 1.6 8 0"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.82"
          />
          <path
            d="M12 6v3"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.55"
          />
        </>
      )}

      {name === "spark" && (
        <>
          <path
            d="M12 2l1.2 4.2L17.5 7.5l-4.3 1.3L12 13l-1.2-4.2L6.5 7.5l4.3-1.3L12 2Z"
            fill="currentColor"
            opacity="0.22"
          />
          <path
            d="M18.6 12.2l.7 2.4 2.4.7-2.4.7-.7 2.4-.7-2.4-2.4-.7 2.4-.7.7-2.4Z"
            fill="currentColor"
            opacity="0.18"
          />
        </>
      )}
    </svg>
  );
}

function StatCard({ label, value, helper }) {
  return (
    <div className="svc-stat svc-revealItem" style={{ ["--item-delay"]: "0ms" }}>
      <div className="svc-statTop">
        <div className="svc-statLabel">{label}</div>
        <div className="svc-statValue">{value}</div>
      </div>
      {helper ? <div className="svc-statHelper">{helper}</div> : null}
    </div>
  );
}

function LaneCard({ icon, title, desc, items, tone }) {
  return (
    <article className={`svc-laneCard tone-${tone} svc-revealItem`}>
      <header className="svc-laneHead">
        <div className="svc-laneHeadLeft">
          <span className="svc-laneIcon" aria-hidden="true">
            <MiniIcon name={icon} />
          </span>

          <div className="svc-laneText">
            <h3 className="svc-laneH3">{title}</h3>
            <p className="svc-laneDesc">{desc}</p>
          </div>
        </div>

        <div className="svc-laneBadge" aria-hidden="true">
          <span className="svc-laneBadgeDot" />
          <span className="svc-laneBadgeLine" />
        </div>
      </header>

      <div className={`svc-itemGrid ${items.length > 8 ? "is-2col" : ""}`}>
        {items.map((t, idx) => (
          <div
            className="svc-item svc-revealItem"
            style={{ ["--item-delay"]: `${idx * 45}ms` }}
            key={t}
          >
            <span className="svc-itemMark" aria-hidden="true" />
            <span className="svc-itemText">{t}</span>
          </div>
        ))}
      </div>
    </article>
  );
}

export default function Services() {
  const [pageReady, setPageReady] = useState(false);
  const revealRefs = useRef(new Map());

  const revealIds = useMemo(
    () => ["svc-hero", "svc-speaking", "svc-course", "svc-lanes"],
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
      { threshold: 0.16, rootMargin: "0px 0px -12% 0px" }
    );

    revealIds.forEach((id) => {
      const el = revealRefs.current.get(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [revealIds]);

  return (
    <main className={`apex-services ${pageReady ? "is-ready" : ""}`} id="services">
     
      <section
        className="svc-hero svc-reveal"
        aria-label="Services header"
        ref={(node) => {
          if (node) revealRefs.current.set("svc-hero", node);
          else revealRefs.current.delete("svc-hero");
        }}
        style={{ ["--reveal-delay"]: "0ms" }}
      >
        <div className="svc-shell">
          <div className="svc-heroInner">
            <div className="svc-heroCopy svc-heroAnimate">
              <div className="svc-eyebrow">Services</div>
              <h1 className="svc-h1">Clear offerings. Built for logistics teams.</h1>

              <p className="svc-lead">
                Pick a lane, mix what you need, and ship outcomes—without noise.
                Everything here is designed to be practical, measurable, and usable.
              </p>

              <div className="svc-featureRow" aria-label="How we work">
                {[
                  { n: "01", t: "Pick a lane", s: "Start with the outcome." },
                  { n: "02", t: "Mix & match", s: "Add what supports execution." },
                  { n: "03", t: "Execute", s: "Sustainably. No chaos." },
                ].map((x, idx) => (
                  <div
                    className="svc-feature svc-revealItem"
                    style={{ ["--item-delay"]: `${idx * 70}ms` }}
                    key={x.n}
                  >
                    <div className="svc-featureNum">{x.n}</div>
                    <div className="svc-featureText">
                      <div className="svc-featureTitle">{x.t}</div>
                      <div className="svc-featureSub">{x.s}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="svc-badgeBar" aria-label="Offerings overview">
                {[
                  { icon: "speaking", label: "Speaking" },
                  { icon: "spark", label: "Course Development" },
                  { icon: "modal", label: "Modal Expertise" },
                  { icon: "process", label: "Process Development" },
                  { icon: "fractional", label: "Fractional Leadership" },
                ].map((b, idx) => (
                  <span
                    className="svc-badge svc-revealItem"
                    style={{ ["--item-delay"]: `${idx * 55}ms` }}
                    key={b.label}
                  >
                    <MiniIcon name={b.icon} /> {b.label}
                  </span>
                ))}
              </div>
            </div>

            <aside className="svc-heroPanel svc-revealItem" style={{ ["--item-delay"]: "120ms" }}>
              <div className="svc-panelTop">
                <div className="svc-panelKicker">Outcomes</div>
                <div className="svc-panelTitle">What engagements deliver</div>
              </div>

              <div className="svc-panelStats" aria-label="Engagement snapshot">
                <StatCard
                  label="Alignment"
                  value="Faster decisions"
                  helper="Clear scope, owners, and next steps."
                />
                <StatCard
                  label="Enablement"
                  value="Usable training"
                  helper="Material teams adopt—not shelfware."
                />
                <StatCard
                  label="Execution"
                  value="Repeatable ops"
                  helper="Docs + SOPs that hold up under load."
                />
              </div>

              <div className="svc-panelLines" aria-label="Included by default">
                {[
                  "Practical templates & examples",
                  "Light-weight documentation",
                  "Measurable milestones",
                ].map((t, idx) => (
                  <div
                    className="svc-panelLine svc-revealItem"
                    style={{ ["--item-delay"]: `${90 + idx * 55}ms` }}
                    key={t}
                  >
                    <span className="svc-panelTick" aria-hidden="true" />
                    {t}
                  </div>
                ))}
              </div>

              <div className="svc-panelFooter" aria-hidden="true">
                <div className="svc-panelWave" />
              </div>
            </aside>
          </div>
        </div>
      </section>


      <section
        className="svc-section svc-reveal"
        aria-label="Speaking engagement"
        ref={(node) => {
          if (node) revealRefs.current.set("svc-speaking", node);
          else revealRefs.current.delete("svc-speaking");
        }}
        style={{ ["--reveal-delay"]: "70ms" }}
      >
        <div className="svc-shell">
          <div className="svc-block">
            <header className="svc-blockHead">
              <div>
                <div className="svc-kicker">Speaking Engagement</div>
                <h2 className="svc-h2">High-signal sessions that don’t waste the room.</h2>
              </div>
              <p className="svc-p svc-pMax">
                Built for logistics audiences—direct, practical, and tailored to the format.
                Use it to align leaders, sharpen teams, and move decisions forward.
              </p>
            </header>

            <div className="svc-formatGrid" aria-label="Speaking formats">
              {[
                { Icon: MdWorkspaces, title: "Conference", sub: "Keynotes & breakout sessions" },
                { Icon: MdGroups, title: "Trade Show", sub: "Audience-ready, practical topics" },
                { Icon: MdPodcasts, title: "Podcast", sub: "Direct insight, no fluff" },
                { Icon: MdMic, title: "Panel", sub: "Moderation or participation" },
                { Icon: MdOutlineLiveTv, title: "LinkedIn Live", sub: "Crisp takes + audience Q&A" },
              ].map((f, idx) => (
                <div
                  className="svc-format svc-revealItem"
                  style={{ ["--item-delay"]: `${idx * 60}ms` }}
                  key={f.title}
                >
                  <f.Icon className="svc-formatIco" aria-hidden="true" />
                  <div className="svc-formatBody">
                    <div className="svc-formatTitle">{f.title}</div>
                    <div className="svc-formatSub">{f.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

  
      <section
        className="svc-section svc-sectionTint svc-reveal"
        aria-label="Course development"
        ref={(node) => {
          if (node) revealRefs.current.set("svc-course", node);
          else revealRefs.current.delete("svc-course");
        }}
        style={{ ["--reveal-delay"]: "110ms" }}
      >
        <div className="svc-shell">
          <div className="svc-block">
            <header className="svc-blockHead">
              <div>
                <div className="svc-kicker">Course Development</div>
                <h2 className="svc-h2">Curriculum that teams can run without you.</h2>
              </div>
              <p className="svc-p svc-pMax">
                Built as modular tracks so companies can onboard, reinforce, and measure performance—without
                creating “training theater.”
              </p>
            </header>

            <div className="svc-trackGrid" aria-label="Course tracks">
              {[
                {
                  tone: "blue",
                  title: "Operational",
                  tags: ["Tracking", "Dispatching", "Load Entry", "Scheduling"],
                },
                {
                  tone: "sky",
                  title: "Sales",
                  tags: [
                    "Carrier Sales",
                    "Shipper-facing Sales",
                    "Account Management",
                    "Assessorial Management",
                  ],
                },
                {
                  tone: "teal",
                  title: "Leadership",
                  tags: [
                    "Executive Guidance & Coaching",
                    "Coaching",
                    "Supervision",
                    "Feedback",
                    "Performance",
                    "KPI Development",
                    "Accountability",
                  ],
                },
              ].map((t, idx) => (
                <article
                  className={`svc-trackCard tone-${t.tone} svc-revealItem`}
                  style={{ ["--item-delay"]: `${idx * 80}ms` }}
                  key={t.title}
                >
                  <div className="svc-trackTop">
                    <div className="svc-trackTitle">{t.title}</div>
                    <div className="svc-trackRule" />
                  </div>
                  <div className="svc-trackTags">
                    {t.tags.map((tag, j) => (
                      <span
                        className="svc-tag svc-revealItem"
                        style={{ ["--item-delay"]: `${idx * 80 + j * 45}ms` }}
                        key={tag}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="svc-section svc-sectionBottom svc-reveal"
        aria-label="Service lanes"
        ref={(node) => {
          if (node) revealRefs.current.set("svc-lanes", node);
          else revealRefs.current.delete("svc-lanes");
        }}
        style={{ ["--reveal-delay"]: "140ms" }}
      >
        <div className="svc-shell">
          <header className="svc-centerHead">
            <h2 className="svc-h2 svc-h2Center">Explore what you need—fast.</h2>
            <p className="svc-p svc-pCenter">
              Three lanes to browse: modal expertise, process development, and fractional leadership.
            </p>
          </header>

          <div className="svc-lanes">
            <LaneCard
              tone="blue"
              icon="modal"
              title="Modal Specific Solutions"
              desc="Hands-on support across modes and constraints."
              items={[
                "Truckload (TL)",
                "Less than Truckload (LTL)",
                "Intermodal (IMDL)",
                "Dray",
                "Rail",
                "Ocean",
                "Cross-border",
                "Cold Chain",
                "Dry",
                "Open Deck",
              ]}
            />

            <LaneCard
              tone="sky"
              icon="process"
              title="Process Development"
              desc="Make execution repeatable with clear documentation."
              items={[
                "SOP",
                "Work Instructions",
                "Step-by-Step guides",
                "Position Descriptions",
                "Comp Plans",
                "Career Mapping & Growth",
              ]}
            />

            <LaneCard
              tone="teal"
              icon="fractional"
              title="Fractional Leadership"
              desc="Add senior bandwidth without adding headcount."
              items={["Sales", "Operations", "Marketing", "GTM strategies", "Written collateral"]}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
