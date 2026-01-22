import React, { useEffect, useMemo, useRef, useState } from "react";
import "../../../assets/styles/home.css";

const sections = [
  {
    id: "community",
    eyebrow: "National Entrepreneurs’ Day",
    title: "Built by community. Powered by purpose.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80",
    content: (
      <>
        <p>
          When I stepped into entrepreneurship, I didn’t do it with a safety net. I did it with
          faith, a strong work ethic, and the belief that our industry deserved better leadership,
          better training, and better support.
        </p>

        <p>
          What truly made this possible wasn’t the idea — it was the people who trusted me,
          referred me, invited me into their organizations, and encouraged me when the work felt
          heavy.
        </p>

        <ul>
          <li>Trusted me with your teams, projects, and culture</li>
          <li>Referred me when you didn’t have to</li>
          <li>Invited me to teach, speak, and guide</li>
          <li>Believed in helping people, process, and purpose rise together</li>
        </ul>

        <p className="signoff">Thank you. From the bottom of my heart.</p>
      </>
    ),
  },
  {
    id: "journey",
    eyebrow: "Entrepreneurship",
    title: "A journey made stronger together.",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1600&q=80",
    content: (
      <>
        <p>
          Entrepreneurship is not a solo journey. It’s early mornings, late nights, big decisions,
          and moments of doubt — balanced by collaboration and community.
        </p>

        <p>
          Apex Tide was built for this industry, but shaped by leaders, builders, and changemakers
          who chose to invest in something better.
        </p>

        <p className="signoff">Thank you for making my dream possible.</p>
      </>
    ),
  },
  {
    id: "impact",
    eyebrow: "Professional Impact",
    title: "Redefining leadership in logistics.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80",
    content: (
      <>
        <p>
          Eileen is the founder of Apex Tide Consulting, a firm focused on leadership, communication,
          and operational excellence across transportation, logistics, and supply chain
          organizations.
        </p>

        <p>
          Her work spans trucking, 3PLs, warehousing, and associations, grounded in one belief:
          people drive performance. By integrating leadership development with inclusion, her
          programs strengthen culture and build durable leadership pipelines.
        </p>
      </>
    ),
  },
  {
    id: "community-work",
    eyebrow: "Community Involvement",
    title: "Building belonging, not just networks.",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1600&q=80",
    content: (
      <>
        <p>
          What sets Eileen apart is her commitment to community over visibility. She mentors women
          at every stage of their careers — from students to executives.
        </p>

        <p>
          Much of this work happens quietly, through one-on-one conversations, coaching, and
          advisory roles that help women see logistics as a long-term career where their voice
          matters.
        </p>
      </>
    ),
  },
  {
    id: "leadership",
    eyebrow: "Leadership",
    title: "Breaking barriers without waiting for permission.",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1600&q=80",
    content: (
      <>
        <p>
          Eileen leads visibly and honestly. She speaks openly about imposter syndrome, burnout,
          being the only woman in the room, and learning to lead without compromising
          authenticity.
        </p>

        <p>
          She doesn’t ask women to adapt to broken systems — she helps organizations fix them.
          Leadership, in her view, requires clarity, confidence, and conviction.
        </p>
      </>
    ),
  },
  {
    id: "education",
    eyebrow: "Education",
    title: "Opening doors to learning and growth.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80",
    content: (
      <>
        <p>
          Education is a cornerstone of Eileen’s work. She designs and delivers leadership training,
          builds certification-aligned learning paths, and supports women pursuing professional
          development.
        </p>

        <p>
          Through Apex Tide Consulting, she ensures women aren’t just invited into logistics —
          they’re equipped to excel.
        </p>
      </>
    ),
  },
];

export default function Home() {
  const [pageReady, setPageReady] = useState(false);
  const sectionRefs = useRef(new Map());


  const ids = useMemo(() => sections.map((s) => s.id), []);


  useEffect(() => {
  
    setPageReady(false);

   
    const raf = requestAnimationFrame(() => setPageReady(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
  
      ids.forEach((id) => {
        const el = sectionRefs.current.get(id);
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
        threshold: 0.18,
        rootMargin: "0px 0px -10% 0px",
      }
    );

    ids.forEach((id) => {
      const el = sectionRefs.current.get(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [ids]);

  return (
    <main id="home" className={`home ${pageReady ? "is-ready" : ""}`}>

      <section className="hero">
        <div className="container">
          <div className="hero-animate">
            <h1>
              Leadership development for logistics organizations ready to build stronger culture,
              clearer communication, and sustainable performance.
            </h1>
            <p className="hero-sub">
              Apex Tide Consulting partners with transportation and supply chain leaders to develop
              people-first leadership that drives results.
            </p>
          </div>
        </div>
      </section>


      <section className="sections">
        <div className="container">
          {sections.map((s, i) => (
            <article
              key={s.id}
              id={s.id}
              ref={(node) => {
                if (node) sectionRefs.current.set(s.id, node);
                else sectionRefs.current.delete(s.id);
              }}
              className={`section ${i % 2 ? "reverse" : ""} section-reveal`}
              style={{
             
                ["--reveal-delay"]: `${i * 90}ms`,
              }}
            >
              <div className="section-image">
                <img src={s.image} alt={s.title} loading="lazy" />
              </div>

              <div className="section-content">
                <p className="eyebrow">{s.eyebrow}</p>
                <h2>{s.title}</h2>
                <div className="copy">{s.content}</div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
