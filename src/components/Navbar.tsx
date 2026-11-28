import { useState, useEffect, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import logo from "@/assets/sj-logo.png";

const navLinks = ["Home", "About", "Projects", "Contact"];
const sectionIds = ["home", "about", "projects", "contact"];

const Navbar = () => {
  const [activeLink, setActiveLink] = useState("Home");
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Scroll-based active section detection — rAF-throttled to avoid
  // a setState per scroll event (which caused re-render storms in prod).
  useEffect(() => {
    if (pathname !== "/") {
      setActiveLink("");
      return;
    }
    let raf = 0;
    let ticking = false;
    const compute = () => {
      ticking = false;
      const scrollY = window.scrollY + 120;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollY) {
          setActiveLink(navLinks[i]);
          return;
        }
      }
      setActiveLink("Home");
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      raf = requestAnimationFrame(compute);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [pathname]);

  const handleClick = useCallback((link: string) => {
    setActiveLink(link);
    const id = link.toLowerCase();
    if (pathname !== "/") {
      navigate({ pathname: "/", hash: `#${id}` });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else navigate({ pathname: "/", hash: `#${id}` });
  }, [navigate, pathname]);

  return (
    <>
      <nav
        className="w-full flex items-center px-3 py-1 sticky top-0 z-50 sm:px-6"
        style={{
          background: "linear-gradient(135deg, #ff2f6d, #ff4f9a)",
          boxShadow: "0 6px 35px rgba(255, 47, 109, 0.4), 0 2px 8px rgba(0,0,0,0.35)",
        }}
      >
        <img
          src={logo}
          alt="SJ Logo"
          className="h-10 w-auto flex-shrink-0 sm:h-[52px]"
          style={{ objectFit: "contain" }}
        />
        <ul className="mx-auto flex gap-2 sm:gap-4 md:gap-9">
          {navLinks.map((link) => (
            <li key={link}>
              <button
                onClick={() => handleClick(link)}
                className={`relative bg-transparent border-none cursor-pointer pb-1 font-body text-xs font-semibold transition-all duration-300 sm:text-sm md:text-lg ${
                  activeLink === link
                    ? "text-hero-heading drop-shadow-[0_0_8px_hsl(var(--hero-heading)/0.7)]"
                    : "text-primary-foreground hover:text-hero-heading hover:drop-shadow-[0_0_8px_hsl(var(--hero-heading)/0.5)]"
                }`}
              >
                {link}
                {activeLink === link && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-hero-heading rounded-full shadow-[0_0_6px_hsl(var(--hero-heading)/0.8)]" />
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className="w-full h-2 bg-gradient-to-b from-background/80 to-background" />
    </>
  );
};

export default Navbar;
