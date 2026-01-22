// Contact.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import "../../../assets/styles/contact.css";
import { MdEmail, MdArrowOutward } from "react-icons/md";
import { FaLinkedinIn } from "react-icons/fa";

function ActionRow({
  icon,
  title,
  desc,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  itemDelay = "0ms",
}) {
  const isExternal = (href) => typeof href === "string" && href.startsWith("http");

  return (
    <div className="ct-row ct-revealItem" style={{ ["--item-delay"]: itemDelay }}>
      <div className="ct-rowIcon" aria-hidden="true">
        {icon}
      </div>

      <div className="ct-rowBody">
        <div className="ct-rowTitle">{title}</div>
        <div className="ct-rowDesc">{desc}</div>

        <div className="ct-rowActions">
          <a
            className="ct-rowPrimary"
            href={primaryHref}
            target={isExternal(primaryHref) ? "_blank" : undefined}
            rel={isExternal(primaryHref) ? "noreferrer" : undefined}
          >
            {primaryLabel} <MdArrowOutward aria-hidden="true" />
          </a>

          {secondaryHref ? (
            <a
              className="ct-rowSecondary"
              href={secondaryHref}
              target={isExternal(secondaryHref) ? "_blank" : undefined}
              rel={isExternal(secondaryHref) ? "noreferrer" : undefined}
            >
              {secondaryLabel}
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default function Contact() {
  const [pageReady, setPageReady] = useState(false);

  const sectionRef = useRef(null);
  const panelRef = useRef(null);

  const revealIds = useMemo(() => ["ct-hero", "ct-panel"], []);

  // ✅ Trigger load animation every reload
  useEffect(() => {
    setPageReady(false);
    const raf = requestAnimationFrame(() => setPageReady(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  // ✅ Reveal panel when it enters the viewport
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      sectionRef.current?.classList.add("is-visible");
      panelRef.current?.classList.add("is-visible");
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
      { threshold: 0.16, rootMargin: "0px 0px -10% 0px" }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    if (panelRef.current) observer.observe(panelRef.current);

    return () => observer.disconnect();
  }, [revealIds]);

  const email = "eileendabrowski@gmail.com";
  const linkedin = "https://www.linkedin.com/in/eileen-dabrowski-a090a7141";

  return (
    <main id="contact" className={`apex-contact ${pageReady ? "is-ready" : ""}`}>
      {/* HEADER */}
      <section
        className="ct-hero ct-reveal"
        aria-label="Contact header"
        ref={sectionRef}
        style={{ ["--reveal-delay"]: "0ms" }}
      >
        <div className="ct-shell">
          <div className="ct-heroTop ct-heroAnimate">
            <div className="ct-eyebrow">Contact</div>
            <h1 className="ct-h1">Let’s connect.</h1>
            <p className="ct-lead">
              Email is best for timelines and details. LinkedIn is best for staying in touch,
              updates, and introductions.
            </p>
          </div>
        </div>
      </section>

      {/* MAIN PANEL */}
      <section className="ct-section" aria-label="Contact methods">
        <div className="ct-shell">
          <div
            className="ct-panel ct-reveal"
            ref={panelRef}
            style={{ ["--reveal-delay"]: "90ms" }}
          >
            {/* LEFT RAIL */}
            <aside className="ct-rail" aria-label="Contact guidance">
              <div className="ct-railBlock ct-revealItem" style={{ ["--item-delay"]: "0ms" }}>
                <div className="ct-railTitle">Best channel</div>
                <div className="ct-railValue">Email</div>
                <div className="ct-railSub">For scope, timelines, and detailed questions.</div>
              </div>

              <div
                className="ct-railDivider ct-revealItem"
                aria-hidden="true"
                style={{ ["--item-delay"]: "70ms" }}
              />

              <div className="ct-railBlock ct-revealItem" style={{ ["--item-delay"]: "110ms" }}>
                <div className="ct-railTitle">Include</div>
                <ul className="ct-railList">
                  <li>What you’re trying to solve</li>
                  <li>Timeline / urgency</li>
                  <li>Team size + role</li>
                  <li>Constraints (modes, tools, regions)</li>
                </ul>
              </div>

              <div
                className="ct-railDivider ct-revealItem"
                aria-hidden="true"
                style={{ ["--item-delay"]: "170ms" }}
              />

              <div className="ct-railBlock ct-revealItem" style={{ ["--item-delay"]: "210ms" }}>
                <div className="ct-railTitle">Tone</div>
                <div className="ct-railNote">
                  Clear, practical, and direct. If it’s not a fit, you’ll still get a helpful next step.
                </div>
              </div>
            </aside>

            {/* RIGHT CONTENT */}
            <div className="ct-content">
              <header className="ct-contentHead ct-revealItem" style={{ ["--item-delay"]: "90ms" }}>
                <div className="ct-contentKicker">Reach out</div>
                <div className="ct-contentTitle">Choose a path</div>
              </header>

              <div className="ct-stack" role="list">
                <ActionRow
                  icon={<MdEmail className="ct-ico" />}
                  title="Email"
                  desc="Best for inquiries, timelines, and details. If you’re reaching out cold, include a one-line goal."
                  primaryHref={`mailto:${email}`}
                  primaryLabel="Email Eileen"
                  secondaryHref={`mailto:${email}`}
                  secondaryLabel={email}
                  itemDelay="160ms"
                />

                <div
                  className="ct-stackDivider ct-revealItem"
                  aria-hidden="true"
                  style={{ ["--item-delay"]: "210ms" }}
                />

                <ActionRow
                  icon={<FaLinkedinIn className="ct-ico" />}
                  title="LinkedIn"
                  desc="Best for staying connected, updates, and quick introductions. Add a note so the request has context."
                  primaryHref={linkedin}
                  primaryLabel="Connect on LinkedIn"
                  secondaryHref={linkedin}
                  secondaryLabel="View profile"
                  itemDelay="250ms"
                />
              </div>

              <div className="ct-footerNote ct-revealItem" style={{ ["--item-delay"]: "320ms" }}>
                <div className="ct-footerTitle">Quick template</div>
                <div className="ct-footerText">
                  “Hi Eileen — I’m reaching out about <strong>[topic]</strong>. Our goal is{" "}
                  <strong>[outcome]</strong>. Timeline is <strong>[date]</strong>. The main
                  constraint is <strong>[constraint]</strong>.”
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
