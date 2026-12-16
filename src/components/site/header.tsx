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
  ["/team", "Team"],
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
        className={`site-header sticky top-0 z-40 bg-background/90 backdrop-blur relative ${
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
        <div className="desktop-header-inner hidden items-center lg:flex">
          <nav className="desktop-primary-nav desktop-primary-nav-left" aria-label="Primary">
            {LINKS.slice(0, 4).map(([to, label]) => (
              <Link
                key={to}
                to={to}
                className="desktop-primary-link"
                activeOptions={{ exact: to === "/" }}
                activeProps={{ className: "desktop-primary-link desktop-primary-link-active" }}
              >
                {label}
              </Link>
            ))}
          </nav>
          <Link to="/" className="desktop-header-logo" aria-label="Grandeur Constructions home" onClick={() => setOpen(false)}>
            <img src="/media/grandeur-logo.png" alt="Grandeur Constructions" />
          </Link>
          <div className="desktop-header-right">
            <nav className="desktop-primary-nav desktop-primary-nav-right" aria-label="Primary">
              {LINKS.slice(4).map(([to, label]) => (
                <Link
                  key={to}
                  to={to}
                  className="desktop-primary-link"
                  activeOptions={{ exact: to === "/" }}
                  activeProps={{ className: "desktop-primary-link desktop-primary-link-active" }}
                >
                  {label}
                </Link>
              ))}
            </nav>
            <div className="desktop-header-actions">
              <a
                href={`tel:${COMPANY.phone.replace(/[^\d+]/g, "")}`}
                className="desktop-header-call"
                aria-label={`Call ${COMPANY.name} at ${COMPANY.phone}`}
              >
                <PhoneCall aria-hidden="true" />
                <span>{COMPANY.phone}</span>
              </a>
              <div className="desktop-header-cta">
                <Button to="/contact">Get a Quote</Button>
              </div>
              <button
                type="button"
                className="site-menu-toggle site-menu-toggle-desktop"
                aria-label={open ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={open}
                aria-controls="site-navigation"
                onClick={toggleMenu}
              >
                {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
              </button>
            </div>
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
          aria-label={`Call ${COMPANY.name}`}
        >
          <PhoneCall aria-hidden="true" />
          <span>Call</span>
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
