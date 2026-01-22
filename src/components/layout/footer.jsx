// Footer.jsx (NO react-router-dom) — scrolls like your Header (smooth + accurate offset)
// Design/classes unchanged.
import React, { useEffect, useRef } from "react";
import "../../assets/styles/footer.css";

import logo from "../../assets/images/logo/apex-transparent.png";
import logoWord from "../../assets/images/logo/apex-tide-word.png";

const NAV_GROUPS = {
  navigation: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "contact", label: "Contact" },
    { id: "faq", label: "FAQ" },
  ],
  empowerment: [
    { id: "empowerment", label: "Empowerment" },
   
  ],
  support: [
   

    { id: "faq", label: "Common Questions" },
  ],
};

export default function Footer() {
  const footerRef = useRef(null);
  const [activeId, setActiveId] = React.useState("home");

  const year = new Date().getFullYear();

  // match Header math: header height + breathing room
  const measureHeaderHeight = () => {
    const header = document.querySelector(".site-header");
    return header?.offsetHeight || 88;
  };

  const getOffset = () => measureHeaderHeight() + 12;

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;

    const offset = getOffset();
    const y = el.getBoundingClientRect().top + window.pageYOffset - offset;

    window.scrollTo({ top: y, behavior: "smooth" });
  };

  const isExternal = (href) => typeof href === "string" && href.startsWith("http");

  const goTo = (id) => (e) => {
    e.preventDefault();
    // immediate visual feedback
    setActiveId(id);

    // allow any layout changes settle (same trick as Header)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        scrollToId(id);
      });
    });
  };

  // Active link sync while scrolling (same IntersectionObserver approach as Header)
  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      const onScroll = () => {
        const offset = getOffset();
        if (window.scrollY < 10) {
          setActiveId("home");
          return;
        }

        let current = "home";
        let best = -Infinity;

        const ids = [
          "home",
          "about",
          "services",
          "empowerment",
          "contact",
          "faq",
        ];

        for (const id of ids) {
          const el = document.getElementById(id);
          if (!el) continue;
          const top = el.getBoundingClientRect().top - offset;
          if (top <= 0 && top > best) {
            best = top;
            current = id;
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

    const ids = ["home", "about", "services", "empowerment", "contact", "faq"];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return;

    let lastActive = "home";
    const activate = (id) => {
      if (id === lastActive) return;
      lastActive = id;
      setActiveId(id);
    };

    const buildObserver = () => {
      const offset = getOffset();
      const rootMargin = `-${offset}px 0px -70% 0px`;

      const observer = new IntersectionObserver(
        (entries) => {
          if (window.scrollY < 10) {
            activate("home");
            return;
          }

          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

          if (visible.length) {
            const id = visible[0].target.getAttribute("id") || "home";
            activate(id);
          } else {
            const nearBottom =
              window.innerHeight + window.scrollY >= document.body.offsetHeight - 4;
            if (nearBottom) activate(ids[ids.length - 1]);
          }
        },
        {
          root: null,
          rootMargin,
          threshold: [0, 0.12, 0.25, 0.45],
        }
      );

      els.forEach((el) => observer.observe(el));
      return observer;
    };

    let observer = buildObserver();

    const onResize = () => {
      observer?.disconnect();
      observer = buildObserver();
    };

    window.addEventListener("resize", onResize);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // helper classes (keeps your existing "is-active" styling)
  const footerLinkClass = (id) =>
    `apex-footer-link ${activeId === id ? "is-active" : ""}`;

  return (
    <footer ref={footerRef} className="apex-footer" aria-label="Site footer">
      <div className="apex-footer-scene" aria-hidden="true">
        <div className="apex-footer-horizon" />
        <div className="apex-footer-ocean" />
      </div>

      <div className="apex-footer-inner">
        <div className="apex-footer-top">
          <div className="apex-footer-brandBlock">
            <a
              href="#home"
              className="apex-footer-brand"
              aria-label="APEX Home"
              onClick={goTo("home")}
            >
              <span className="apex-footer-brandRow">
                <img src={logo} alt="APEX logo" className="apex-footer-logo" />
                <img
                  src={logoWord}
                  alt="APEX Tide Consulting"
                  className="apex-footer-word"
                />
              </span>
            </a>

            <p className="apex-footer-tagline">
              Strategic consulting for leaders and organizations navigating
              growth, change, and performance improvement.
            </p>
          </div>

          <div>
            <div className="apex-footer-colTitle">NAVIGATION</div>
            <div className="apex-footer-links">
              {NAV_GROUPS.navigation.map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  className={footerLinkClass(l.id)}
                  onClick={goTo(l.id)}
                  aria-current={activeId === l.id ? "page" : undefined}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="apex-footer-colTitle">EMPOWERMENT</div>
            <div className="apex-footer-links">
              {/* section link */}
              <a
                href="#empowerment"
                className={footerLinkClass("empowerment")}
                onClick={goTo("empowerment")}
                aria-current={activeId === "empowerment" ? "page" : undefined}
              >
                Empowerment
              </a>

              {/* keep these as normal links if they are real pages */}
              {NAV_GROUPS.empowerment
                .filter((x) => x.href)
                .map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    className="apex-footer-link"
                    target={isExternal(l.href) ? "_blank" : undefined}
                    rel={isExternal(l.href) ? "noreferrer" : undefined}
                  >
                    {l.label}
                  </a>
                ))}
            </div>
          </div>

          <div>
            <div className="apex-footer-colTitle">SUPPORT</div>
            <div className="apex-footer-links">
              {NAV_GROUPS.support.map((l) => {
                if (l.id) {
                  return (
                    <a
                      key={l.id}
                      href={`#${l.id}`}
                      className={footerLinkClass(l.id)}
                      onClick={goTo(l.id)}
                      aria-current={activeId === l.id ? "page" : undefined}
                    >
                      {l.label}
                    </a>
                  );
                }

                return (
                  <a key={l.href} href={l.href} className="apex-footer-link">
                    {l.label}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="apex-footer-divider" />

        <div className="apex-footer-bottom">
          <div className="apex-footer-copy">© {year} APEX. All rights reserved.</div>

          <div className="apex-footer-miniLinks">
            <a href="/privacy" className="apex-footer-miniLink">
              Privacy
            </a>
            <a href="/terms" className="apex-footer-miniLink">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
