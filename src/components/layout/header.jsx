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

  const getOffset = () => measureHeaderHeight() + 12;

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

  // ✅ FIX: active underline based on "most visible section under the header"
  useEffect(() => {
    let ticking = false;

    const ids = NAV.map((n) => n.id);

    const computeActiveByVisibility = () => {
      const offset = getOffset();
      const vh = window.innerHeight;

      // If near top, always Home
      if (window.scrollY < 10) {
        setActiveId("home");
        return;
      }

      let bestId = "home";
      let bestVisible = 0;

      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;

        const rect = el.getBoundingClientRect();

        // Visible area in the viewport BELOW the sticky header
        const top = Math.max(rect.top, offset);
        const bottom = Math.min(rect.bottom, vh);
        const visible = Math.max(0, bottom - top);

        if (visible > bestVisible) {
          bestVisible = visible;
          bestId = id;
        }
      }

      // If at very bottom, force last section
      const nearBottom =
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 2;
      if (nearBottom) bestId = ids[ids.length - 1];

      setActiveId(bestId);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        computeActiveByVisibility();
        ticking = false;
      });
    };

    // initial
    computeActiveByVisibility();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // nav click
  const goTo = (id) => (e) => {
    e.preventDefault();

    const wasOpen = mobileOpen;
    if (wasOpen) setMobileOpen(false);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setHeaderCssVar();
        setActiveId(id); // immediate UI feedback
        scrollToId(id);
      });
    });
  };

  const isActive = useMemo(() => (id) => id === activeId, [activeId]);

  return (
    <header ref={headerRef} className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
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

          <a href="#contact" className="btn btn-primary nav-mobile-cta" onClick={goTo("contact")}>
            Contact
          </a>
        </div>
      </div>
    </header>
  );
}
