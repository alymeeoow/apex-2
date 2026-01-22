import React, { useMemo, useState, useEffect, useRef } from "react";
import "../../../assets/styles/faq.css";
import { MdArrowOutward } from "react-icons/md";

export default function FAQ() {
  const [pageReady, setPageReady] = useState(false);
  const heroRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    setPageReady(false);
    const raf = requestAnimationFrame(() => setPageReady(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      heroRef.current?.classList.add("is-visible");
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

    if (heroRef.current) observer.observe(heroRef.current);
    if (panelRef.current) observer.observe(panelRef.current);

    return () => observer.disconnect();
  }, []);

  const faqs = useMemo(
    () => [
      {
        category: "General",
        q: "Who do you typically work with?",
        a: (
          <>
            <p>We work with:</p>
            <ul>
              <li>Transportation and logistics companies (3PLs, brokerages, asset-based carriers)</li>
              <li>Shippers and supply-chain organizations</li>
              <li>Industry associations and professional organizations</li>
              <li>Technology and service providers supporting the logistics ecosystem</li>
            </ul>
            <p>
              Most of our clients are growth-minded organizations that have outgrown informal processes and need
              structure without bureaucracy.
            </p>
          </>
        ),
      },
      {
        category: "General",
        q: "What makes Apex Tide different from other consultants?",
        a: (
          <>
            <p>We don’t deliver generic frameworks or theory decks.</p>
            <p>Our work is:</p>
            <ul>
              <li>Industry-specific (transportation and logistics is our home)</li>
              <li>Execution-focused (clear deliverables, not abstract advice)</li>
              <li>People-centered (we design systems teams actually use)</li>
              <li>Metric-driven (performance, ROI, and accountability matter)</li>
            </ul>
            <p>
              We blend strategic thinking with real-world operational experience, so what we build actually works in
              day-to-day environments.
            </p>
          </>
        ),
      },
      {
        category: "Services",
        q: "What types of projects do you take on?",
        a: (
          <>
            <p>Common engagements include:</p>
            <ul>
              <li>Go-to-market and sales strategy development</li>
              <li>Marketing strategy, positioning, and content frameworks</li>
              <li>Learning &amp; development programs and training architecture</li>
              <li>Organizational structure, role clarity, and performance metrics</li>
              <li>Change management and operational process design</li>
              <li>Executive facilitation, workshops, and industry education</li>
            </ul>
            <p>Projects range from short-term strategic sprints to longer-term advisory partnerships.</p>
          </>
        ),
      },
      {
        category: "Positioning",
        q: "Is Apex Tide a marketing firm, a sales consultancy, or an operations consultancy?",
        a: (
          <>
            <p>Yes, and intentionally so.</p>
            <p>
              Transportation organizations don’t operate in silos, and neither do we. Apex Tide works at the
              intersection of:
            </p>
            <ul>
              <li>Sales</li>
              <li>Marketing</li>
              <li>Operations</li>
              <li>Leadership</li>
            </ul>
            <p>Our role is often to connect the dots between teams so strategies don’t break down during execution.</p>
          </>
        ),
      },
      {
        category: "Clients",
        q: "Do you work with companies of a certain size?",
        a: (
          <>
            <p>We don’t have a strict size requirement.</p>
            <p>We typically work with:</p>
            <ul>
              <li>Small to mid-sized organizations preparing to scale</li>
              <li>Mid-market companies refining structure and performance</li>
              <li>Industry organizations building education, programs, or member value</li>
            </ul>
            <p>What matters most is readiness for clarity, accountability, and follow-through.</p>
          </>
        ),
      },
      {
        category: "Process",
        q: "What does a typical engagement look like?",
        a: (
          <>
            <p>Every engagement starts with discovery to understand:</p>
            <ul>
              <li>Business goals</li>
              <li>Current challenges</li>
              <li>Team dynamics</li>
              <li>Market conditions</li>
            </ul>
            <p>
              From there, we design a clear scope with defined outcomes, deliverables, and timelines. Clients always
              know what’s being built, why it matters, and how success will be measured.
            </p>
          </>
        ),
      },
      {
        category: "Outcomes",
        q: "How do you measure success?",
        a: (
          <>
            <p>Success looks different for every client, but typically includes:</p>
            <ul>
              <li>Clearer roles and responsibilities</li>
              <li>Improved cross-functional alignment</li>
              <li>Stronger execution and follow-through</li>
              <li>Better use of time, tools, and talent</li>
              <li>Measurable performance improvements tied to business goals</li>
            </ul>
            <p>We believe clarity is a leading indicator of performance.</p>
          </>
        ),
      },
      {
        category: "Services",
        q: "Do you offer training or just strategy?",
        a: (
          <>
            <p>Both.</p>
            <p>We design strategy and help teams adopt it through:</p>
            <ul>
              <li>Training programs</li>
              <li>Workshops</li>
              <li>Playbooks and toolkits</li>
              <li>Ongoing coaching and support</li>
            </ul>
            <p>Strategy without enablement doesn’t stick, and we don’t leave clients with shelfware.</p>
          </>
        ),
      },
      {
        category: "Focus",
        q: "What industries do you specialize in?",
        a: (
          <>
            <p>Our core focus is:</p>
            <ul>
              <li>Transportation</li>
              <li>Logistics</li>
              <li>Supply chain</li>
              <li>Freight, brokerage, and logistics technology</li>
            </ul>
            <p>
              This specialization allows us to move faster, ask better questions, and build solutions that reflect
              industry realities, not assumptions.
            </p>
          </>
        ),
      },
      {
        category: "Services",
        q: "Are you available for speaking, workshops, or industry events?",
        a: (
          <>
            <p>Yes. Apex Tide regularly supports:</p>
            <ul>
              <li>Executive workshops</li>
              <li>Team offsites</li>
              <li>Sales and marketing training sessions</li>
              <li>Industry conferences and association programs</li>
            </ul>
            <p>We’re known for sessions that are practical, engaging, and immediately applicable.</p>
          </>
        ),
      },
      {
        category: "Approach",
        q: "What is it like to work with you?",
        a: (
          <>
            <p>Clients often describe working with Apex Tide as:</p>
            <ul>
              <li>Structured but flexible</li>
              <li>Honest and direct</li>
              <li>Collaborative and practical</li>
              <li>Calm in complexity</li>
              <li>Focused on long-term impact, not quick fixes</li>
            </ul>
            <p>We challenge assumptions when needed, and always with the goal of strengthening the outcome.</p>
          </>
        ),
      },
      {
        category: "Fit",
        q: "How do we know if Apex Tide is the right fit?",
        a: (
          <>
            <p>If you’re:</p>
            <ul>
              <li>Tired of reactive decision-making</li>
              <li>Looking for clarity, structure, and momentum</li>
              <li>Ready to move from ideas to execution</li>
              <li>Interested in building systems that actually scale</li>
            </ul>
            <p>…then Apex Tide is likely a strong fit.</p>
          </>
        ),
      },
      {
        category: "Getting Started",
        q: "How do we get started?",
        a: (
          <>
            <p>The best first step is a conversation.</p>
            <p>
              We’ll talk through your goals, challenges, and priorities and determine whether there’s a meaningful way
              we can support your business.
            </p>
          </>
        ),
      },
    ],
    []
  );

  const categories = useMemo(() => {
    const set = new Set(faqs.map((f) => f.category));
    return ["All", ...Array.from(set)];
  }, [faqs]);

  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const [answerKey, setAnswerKey] = useState(0);

  const filteredFaqs = useMemo(() => {
    const base = activeCategory === "All" ? faqs : faqs.filter((f) => f.category === activeCategory);
    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter((f) => (f.q + " " + f.category).toLowerCase().includes(q));
  }, [faqs, activeCategory, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [activeCategory, query]);

  useEffect(() => {
    setAnswerKey((k) => k + 1);
  }, [activeIndex, filteredFaqs]);

  const activeItem = filteredFaqs[activeIndex];

  return (
    <main    id="faq"    className={`apex-faq ${pageReady ? "is-ready" : ""}`}>
  
      <section 
  
        className="fq-hero fq-reveal"
        aria-label="FAQ header"
        ref={heroRef}
        style={{ ["--reveal-delay"]: "0ms" }}
      >
        <div className="fq-shell">
          <div className="fq-heroTop fq-heroAnimate">
            <div className="fq-eyebrow">FAQ</div>
            <h1 className="fq-h1">Frequently asked questions</h1>
            <p className="fq-lead">
              Browse by category, search quickly, and get a clear answer without digging through long pages.
            </p>
          </div>
        </div>
      </section>

      <section className="fq-section" aria-label="FAQ content">
        <div className="fq-shell">
          <div className="fq-panel fq-reveal" ref={panelRef} style={{ ["--reveal-delay"]: "90ms" }}>
            <aside className="fq-left" aria-label="FAQ list">
              <div className="fq-leftTop">
                <div className="fq-filters">
                  <div className="fq-cats fq-revealItem" style={{ ["--item-delay"]: "0ms" }} aria-label="Categories">
                    {categories.map((c) => (
                      <button
                        key={c}
                        type="button"
                        className={`fq-cat ${c === activeCategory ? "is-active" : ""}`}
                        onClick={() => setActiveCategory(c)}
                      >
                        {c}
                      </button>
                    ))}
                  </div>

                  <div className="fq-searchWrap fq-revealItem" style={{ ["--item-delay"]: "80ms" }}>
                    <input
                      className="fq-search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search questions…"
                      aria-label="Search questions"
                    />
                    <div className="fq-count" aria-label="Result count">
                      {filteredFaqs.length} results
                    </div>
                  </div>
                </div>
              </div>

              <div className="fq-list" role="listbox" aria-label="Questions">
                {filteredFaqs.map((item, idx) => (
                  <button
                    key={`${item.category}-${item.q}`}
                    type="button"
                    className={`fq-qRow fq-revealItem ${idx === activeIndex ? "is-active" : ""}`}
                    style={{ ["--item-delay"]: `${120 + idx * 40}ms` }}
                    onClick={() => setActiveIndex(idx)}
                    role="option"
                    aria-selected={idx === activeIndex}
                  >
                    <div className="fq-qTop">
                      <div className="fq-q">{item.q}</div>
                      <div className="fq-pill">{item.category}</div>
                    </div>
                    <div className="fq-qHint">Open answer →</div>
                  </button>
                ))}

                {filteredFaqs.length === 0 ? (
                  <div className="fq-empty fq-revealItem" style={{ ["--item-delay"]: "140ms" }}>
                    <div className="fq-emptyTitle">No matches</div>
                    <div className="fq-emptySub">Try a different keyword or switch category.</div>
                  </div>
                ) : null}
              </div>
            </aside>

            <div className="fq-right" aria-label="Answer panel">
              {activeItem ? (
                <>
                  <header className="fq-answerHead fq-revealItem" style={{ ["--item-delay"]: "140ms" }}>
                    <div className="fq-answerKicker">Answer</div>
                    <div className="fq-answerQ">{activeItem.q}</div>
                    <div className="fq-answerMeta">
                      <span className="fq-answerTag">{activeItem.category}</span>
                    </div>
                  </header>

                  <div className="fq-answerBody fq-answerSwap" key={answerKey}>
                    <div className="fq-answerInner">{activeItem.a}</div>
                  </div>

                  <div className="fq-cta fq-revealItem" style={{ ["--item-delay"]: "220ms" }}>
                    <div className="fq-ctaText">
                      Still have a question? Reach out and we’ll point you in the right direction.
                    </div>

                    {/* ✅ One-page anchor scroll */}
                    <a className="fq-ctaLink" href="#contact">
                      Contact <MdArrowOutward aria-hidden="true" />
                    </a>
                  </div>
                </>
              ) : (
                <div className="fq-rightEmpty fq-revealItem" style={{ ["--item-delay"]: "140ms" }}>
                  Select a question to view the answer.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
