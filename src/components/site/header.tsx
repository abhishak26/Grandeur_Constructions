import { Link, useRouterState } from "@tanstack/react-router";
import { Building2, Menu, MessageCircle, PhoneCall, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/site/bits";
import { COMPANY } from "@/lib/company";

const LINKS = [
  ["/", "Home"],
  ["/about", "About Us"],
  ["/services", "Services"],
  ["/projects", "Projects"],
  ["/gallery", "Gallery"],
  ["/blog", "Blog"],
  ["/contact", "Contact"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [desktopHeaderVisible, setDesktopHeaderVisible] = useState(true);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    let previousScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (open || currentScrollY <= 8) {
        setDesktopHeaderVisible(true);
      } else if (currentScrollY > previousScrollY + 4) {
        setDesktopHeaderVisible(false);
      } else if (currentScrollY < previousScrollY - 4) {
        setDesktopHeaderVisible(true);
      }
      previousScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [open]);

  function toggleMenu() {
    setDesktopHeaderVisible(true);
    setOpen((value) => !value);
  }

  return (
    <>
      <header
        className={`site-header sticky top-0 z-40 bg-background ${
          desktopHeaderVisible ? "" : "desktop-header-hidden"
        }`}
      >
        <button
          type="button"
          className="site-menu-toggle site-menu-toggle-mobile"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={toggleMenu}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <Link to="/" className="mobile-header-logo lg:hidden" onClick={() => setOpen(false)}>
          <img src="/media/grandeur-logo.png" alt="Grandeur Constructions" />
        </Link>
        <div className="site-header-bar">
          <Link to="/" className="site-header-brand" aria-label="Grandeur Constructions home">
            <img src="/media/grandeur-logo.png" alt="Grandeur Constructions" />
          </Link>
          <nav className="site-desktop-nav" aria-label="Primary">
            {LINKS.map(([to, label]) => (
              <Link
                key={to}
                to={to}
                className="site-desktop-link"
                activeOptions={{ exact: to === "/" }}
                activeProps={{ className: "site-desktop-link is-active" }}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="site-header-actions">
            <a
              href={`tel:${COMPANY.phone.replace(/[^\d+]/g, "")}`}
              className="site-header-phone"
              aria-label={`Call ${COMPANY.name} at ${COMPANY.phone}`}
              title={`Call ${COMPANY.phone}`}
            >
              <PhoneCall aria-hidden="true" />
              <span>{COMPANY.phone}</span>
            </a>
            <Button to="/contact" className="site-header-quote">Get a Quote</Button>
          </div>
        </div>
      </header>
      {open ? (
        <>
          <button
            type="button"
            className="site-nav-backdrop"
            aria-label="Close navigation menu"
            onClick={() => setOpen(false)}
          />
          <nav
            id="site-navigation"
            className="site-nav-panel bg-background px-5 py-4"
            aria-label="Main navigation"
          >
            <div className="site-nav-drawer-header">
              <Link to="/" className="site-nav-drawer-logo" aria-label="Grandeur Constructions home" onClick={() => setOpen(false)}>
                <img src="/media/grandeur-logo.png" alt="Grandeur Constructions" />
              </Link>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setOpen(false)}
              >
                <X aria-hidden="true" />
              </button>
            </div>
            <ul className="space-y-1">
              {LINKS.map(([to, label]) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="block rounded-xl px-3 py-3 text-base text-secondary hover:bg-surface"
                    activeOptions={{ exact: to === "/" }}
                    activeProps={{
                      className: "block rounded-xl bg-surface px-3 py-3 text-base font-semibold text-secondary",
                    }}
                    onClick={() => setOpen(false)}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-3">
              <a
                className="site-drawer-phone"
                href={`tel:${COMPANY.phone.replace(/[^\d+]/g, "")}`}
              >
                <PhoneCall aria-hidden="true" /> {COMPANY.phone}
              </a>
              <Button to="/contact" className="w-full">
                Get a Quote
              </Button>
            </div>
          </nav>
        </>
      ) : null}
      <nav className="mobile-bottom-nav lg:hidden" aria-label="Mobile quick actions">
        <a
          href={`tel:${COMPANY.phone.replace(/[^\d+]/g, "")}`}
          className="mobile-bottom-nav-item"
          aria-label={`Call ${COMPANY.name} at ${COMPANY.phone}`}
        >
          <PhoneCall aria-hidden="true" />
        </a>
        <Link to="/contact" className="mobile-bottom-nav-item" aria-label="Send an enquiry">
          <MessageCircle aria-hidden="true" />
          <span>Enquire</span>
        </Link>
        <Link to="/projects" className="mobile-bottom-nav-item" aria-label="View projects">
          <Building2 aria-hidden="true" />
          <span>Projects</span>
        </Link>
      </nav>
    </>
  );
}
