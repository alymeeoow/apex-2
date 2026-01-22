import React, { useEffect, useMemo, useRef, useState } from "react";
import "../../assets/styles/header.css";

import LogoIcon from "../../assets/images/logo/apex-transparent.png";
import LogoWord from "../../assets/images/logo/apex-tide-word.png";

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "empowerment", label: "Empowerment" },
  { id: "contact", label: "Contact" },
  { id: "faq", label: "FAQ" },
];

export default function Header() {
  const headerRef = useRef(null);

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");

  // ----- Single source of truth -----
  const measureHeaderHeight = () => headerRef.current?.offsetHeight || 88;

  const setHeaderCssVar = () => {
    const h = measureHeaderHeight();
    document.documentElement.style.setProperty("--header-h", `${h}px`);
  };

  const getOffset = () => {
    // one consistent offset for both scroll + observer math
    return measureHeaderHeight() + 12;
  };

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;

    const offset = getOffset();
    const y = el.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  // keep css var updated
  useEffect(() => {
    setHeaderCssVar();
    window.addEventListener("resize", setHeaderCssVar);
    return () => window.removeEventListener("resize", setHeaderCssVar);
  }, []);

  // shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 2);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ✅ FIX: Active underline using IntersectionObserver with header-aware rootMargin
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // fallback (old logic) if IO unsupported (rare)
    if (!("IntersectionObserver" in window)) {
      const onScroll = () => {
        const offset = getOffset();
        if (window.scrollY < 10) {
          setActiveId("home");
          return;
        }

        let current = "home";
        let best = -Infinity;

        for (const item of NAV) {
          const el = document.getElementById(item.id);
          if (!el) continue;
          const top = el.getBoundingClientRect().top - offset;
          if (top <= 0 && top > best) {
            best = top;
            current = item.id;
          }
        }
        setActiveId(current);
      };

      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      return () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      };
    }

    const ids = NAV.map((n) => n.id);
    const els = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (els.length === 0) return;

    let lastActive = "home";

    const activate = (id) => {
      if (id === lastActive) return;
      lastActive = id;
      setActiveId(id);
    };

    const buildObserver = () => {
      const offset = getOffset();

      // We want the section to become "active" as soon as it enters
      // the viewport area just under the header line.
      // rootMargin top is negative header height so "intersection"
      // starts right under the sticky header.
      const rootMargin = `-${offset}px 0px -70% 0px`;

      const observer = new IntersectionObserver(
        (entries) => {
          // Pick the most relevant visible section (highest intersectionRatio)
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

          if (window.scrollY < 10) {
            activate("home");
            return;
          }

          if (visible.length > 0) {
            const id = visible[0].target.getAttribute("id") || "home";
            activate(id);
          } else {
            // If none intersect (rare), keep current.
            // But if we’re at bottom, set to last section.
            const nearBottom =
              window.innerHeight + window.scrollY >= document.body.offsetHeight - 4;
            if (nearBottom) activate(ids[ids.length - 1]);
          }
        },
        {
          root: null,
          rootMargin,
          threshold: prefersReduced ? [0, 0.01] : [0, 0.12, 0.25, 0.45],
        }
      );

      els.forEach((el) => observer.observe(el));
      return observer;
    };

    let observer = buildObserver();

    // rebuild observer when header height changes (mobile menu open/close or resize)
    const onResize = () => {
      observer?.disconnect();
      setHeaderCssVar();
      observer = buildObserver();
    };

    window.addEventListener("resize", onResize);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ✅ Accurate nav click (mobile + desktop)
  const goTo = (id) => (e) => {
    e.preventDefault();

    const wasOpen = mobileOpen;
    if (wasOpen) setMobileOpen(false);

    // wait for menu collapse + header to re-measure
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setHeaderCssVar();
        // set active immediately for UI feedback
        setActiveId(id);
        scrollToId(id);
      });
    });
  };

  const isActive = useMemo(() => (id) => id === activeId, [activeId]);

  return (
    <header
      ref={headerRef}
      className={`site-header ${scrolled ? "is-scrolled" : ""}`}
    >
      <div className="container header-inner">
        <a href="#home" className="brand" onClick={goTo("home")}>
          <img className="brand-icon" src={LogoIcon} alt="Apex Tide logo icon" />
          <img className="brand-word" src={LogoWord} alt="Apex Tide Consulting" />
        </a>

        <nav className="nav-desktop" aria-label="Primary navigation">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${isActive(item.id) ? "is-active" : ""}`}
              onClick={goTo(item.id)}
              aria-current={isActive(item.id) ? "page" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="menu-btn"
            type="button"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => {
              setMobileOpen((v) => !v);
              requestAnimationFrame(() => {
                requestAnimationFrame(() => setHeaderCssVar());
              });
            }}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`nav-mobile ${mobileOpen ? "open" : ""}`}>
        <div className="container nav-mobile-inner">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-mobile-link ${isActive(item.id) ? "is-active" : ""}`}
              onClick={goTo(item.id)}
              aria-current={isActive(item.id) ? "page" : undefined}
            >
              {item.label}
            </a>
          ))}

          <a
            href="#contact"
            className="btn btn-primary nav-mobile-cta"
            onClick={goTo("contact")}
          >
            Contact
          </a>
        </div>
      </div>
    </header>
  );
}
