// Empowerment.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import "../../../assets/styles/empowerment.css";

const EmpowermentImg1 =
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80";

const EmpowermentImg2 =
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80";

export default function Empowerment() {
  const [pageReady, setPageReady] = useState(false);
  const revealRefs = useRef(new Map());

  const revealIds = useMemo(
    () => ["emp-hero", "emp-section-1", "emp-section-2"],
    []
  );

  // ✅ Trigger load animation every reload
  useEffect(() => {
    setPageReady(false);
    const raf = requestAnimationFrame(() => setPageReady(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  // ✅ Reveal sections when they enter the viewport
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
    <main id="empowerment" className={`apex-empower ${pageReady ? "is-ready" : ""}`}>
      {/* HERO (uses same visual style as About Hero, but animated) */}
      <section
        className="empower-hero empower-reveal"
        ref={(node) => {
          if (node) revealRefs.current.set("emp-hero", node);
          else revealRefs.current.delete("emp-hero");
        }}
        style={{ ["--reveal-delay"]: "0ms" }}
      >
        <div className="empower-shell">
          <div className="empower-heroInner empower-heroAnimate">
            <p className="empower-heroEyebrow">Empowerment</p>
            <h1 className="empower-heroTitle">How Eileen Empowers Women in the Industry</h1>
            <p className="empower-heroSub">
              How Eileen builds education, systems, and confidence that help women enter, stay, and
              rise in transportation and supply chain leadership.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 1 */}
      <section
        className="empower-section empower-reveal"
        id="empowerment-section-1"
        ref={(node) => {
          if (node) revealRefs.current.set("emp-section-1", node);
          else revealRefs.current.delete("emp-section-1");
        }}
        style={{ ["--reveal-delay"]: "90ms" }}
      >
        <div className="empower-shell">
          <div className="empower-grid">
            {/* LEFT */}
            <aside className="empower-left">
              <div className="empower-leftFlow">
                <div className="empower-leftStack">
                  <div className="empower-mediaCard empower-revealItem" style={{ ["--item-delay"]: "0ms" }}>
                    <div className="empower-image">
                      <img
                        src={EmpowermentImg1}
                        alt="Women in logistics leadership"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  <div className="empower-infoCard empower-revealItem" style={{ ["--item-delay"]: "70ms" }}>
                    <div className="empower-infoTitle">How Eileen Empowers Women</div>

                    <div className="empower-chipGrid">
                      {[
                        "Leadership Education",
                        "Advancement Systems",
                        "Mentorship + Sponsorship",
                        "Confidence + Communication",
                        "Normalization",
                      ].map((t, idx) => (
                        <span
                          className="empower-chip empower-revealItem"
                          style={{ ["--item-delay"]: `${110 + idx * 45}ms` }}
                          key={t}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="empower-quote empower-revealItem" style={{ ["--item-delay"]: "190ms" }}>
                  She empowers not by telling women they can lead, but by giving them the tools,
                  support, and belief to do so.
                </p>
              </div>
            </aside>

            {/* RIGHT */}
            <div className="empower-right">
              <div className="empower-rail">
                <div className="empower-eyebrow empower-revealItem" style={{ ["--item-delay"]: "40ms" }}>
                  Empowerment
                </div>

                <h2 className="empower-title empower-revealItem" style={{ ["--item-delay"]: "80ms" }}>
                  How Eileen Has Empowered Women in Logistics
                </h2>

                <p className="empower-lead empower-revealItem" style={{ ["--item-delay"]: "120ms" }}>
                  Eileen empowers women by building real-world education, systems, and support that
                  help women enter, stay, and rise in transportation.
                </p>

                <div className="empower-card empower-revealItem" style={{ ["--item-delay"]: "160ms" }}>
                  <h3 className="empower-cardTitle">Eileen empowers women by:</h3>

                  <ul className="empower-list">
                    {[
                      "Making leadership education accessible and relevant",
                      "Creating systems that support advancement—not just entry",
                      "Mentoring, sponsoring, and advocating for women consistently",
                      "Teaching communication, confidence, and strategic thinking",
                      "Normalizing women’s leadership in transportation spaces",
                    ].map((li, idx) => (
                      <li
                        className="empower-revealItem"
                        style={{ ["--item-delay"]: `${210 + idx * 40}ms` }}
                        key={li}
                      >
                        {li}
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="empower-card empower-card--accent empower-revealItem"
                  style={{ ["--item-delay"]: "220ms" }}
                >
                  <p>
                    Eileen Dabrowski empowers women in logistics not by standing in front of them,
                    but by standing beside them, opening doors, and making sure no one walks the
                    road alone.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 */}
      <section
        className="empower-section empower-alt empower-reveal"
        id="empowerment-section-2"
        ref={(node) => {
          if (node) revealRefs.current.set("emp-section-2", node);
          else revealRefs.current.delete("emp-section-2");
        }}
        style={{ ["--reveal-delay"]: "140ms" }}
      >
        <div className="empower-shell">
          <div className="empower-grid">
            {/* LEFT */}
            <aside className="empower-left">
              <div className="empower-leftStack">
                <div className="empower-mediaCard empower-revealItem" style={{ ["--item-delay"]: "0ms" }}>
                  <div className="empower-image">
                    <img
                      src={EmpowermentImg2}
                      alt="Industry leadership and education"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="empower-infoCard empower-revealItem" style={{ ["--item-delay"]: "80ms" }}>
                  <div className="empower-infoTitle">Amplifying the Impact</div>

                  <div className="empower-miniStats">
                    {[
                      { n: "01", t: "Platform, not a trophy" },
                      { n: "02", t: "Visibility + pathways" },
                      { n: "03", t: "Scholarship + mentorship" },
                    ].map((s, idx) => (
                      <div
                        className="empower-miniStat empower-revealItem"
                        style={{ ["--item-delay"]: `${120 + idx * 65}ms` }}
                        key={s.n}
                      >
                        <div className="empower-miniNum">{s.n}</div>
                        <div className="empower-miniLabel">{s.t}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div
                className="empower-card empower-card--accent1 empower-revealItem"
                style={{ ["--item-delay"]: "210ms" }}
              >
                <p>That is leadership.</p>
                <p>That is impact.</p>
                <p>And that is why she deserves the Empowering Women into Logistics Award.</p>
              </div>
            </aside>

            {/* RIGHT */}
            <div className="empower-right">
              <div className="empower-rail">
                <div className="empower-eyebrow empower-revealItem" style={{ ["--item-delay"]: "40ms" }}>
                  If Chosen
                </div>

                <h2 className="empower-title empower-revealItem" style={{ ["--item-delay"]: "80ms" }}>
                  Amplifying the Impact
                </h2>

                <div
                  className="empower-card empower-card--soft empower-revealItem"
                  style={{ ["--item-delay"]: "120ms" }}
                >
                  <p>
                    If selected for the Empowering Women into Logistics Award, Eileen would use the
                    recognition as a platform, not a trophy.
                  </p>

                  <p>
                    The award would fuel expanded visibility, scholarship, mentorship, and
                    leadership pathways—not mark a finish line.
                  </p>
                </div>

                <div className="empower-card empower-revealItem" style={{ ["--item-delay"]: "170ms" }}>
                  <h3 className="empower-cardTitle">Accolades &amp; Industry Relevance</h3>

                  <p>
                    Eileen is widely respected as a transportation strategist, educator, and
                    leadership voice whose impact continues to grow as more women step into
                    leadership roles.
                  </p>

                  <p>
                    She launched and scaled a woman-owned business in one of the most difficult
                    markets and exceeded expectations by living her mantra: be a good human.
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
