import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ClipboardCheck, HardHat, KeyRound } from "lucide-react";
import { getServices } from "@/lib/public.functions";
import "@/styles/services.css";

const PROCESS_STEPS = [
  {
    number: "01.",
    title: "Pre-Site Scoping & BOQ",
    body: "Transparent bill of quantities, material specs, and fixed milestones agreed upfront.",
    Icon: ClipboardCheck,
  },
  {
    number: "02.",
    title: "Quality-Controlled Execution",
    body: "Dedicated site supervision, structural checks, and scheduled progress updates.",
    Icon: HardHat,
  },
  {
    number: "03.",
    title: "On-Time Handover",
    body: "Complete documentation, final snag clearance, and warranty support.",
    Icon: KeyRound,
  },
] as const;

export const Route = createFileRoute("/_site/services/")({
  loader: () => getServices(),
  head: () => ({
    meta: [
      { title: "Services · Grandeur Constructions" },
      {
        name: "description",
        content:
          "Residential construction, commercial construction, interior design, turnkey construction and renovation in Chennai.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const { servicesFull } = Route.useLoaderData();

  return (
    <div className="services-page">
      <section className="services-hero" aria-labelledby="services-title">
        <div className="services-shell">
          <p className="services-eyebrow">What we do</p>
          <h1 id="services-title">Our services</h1>
          <p className="services-hero-copy">
            From standalone residences to commercial workspaces, every project is scoped, priced,
            and planned before a single brick is laid.
          </p>
        </div>
      </section>

      <section className="services-catalogue" aria-label="Construction services">
        <div className="services-shell">
          <div className="services-grid">
            {servicesFull.map((service) => (
              <Link
                key={service.id}
                to="/services/$slug"
                params={{ slug: service.slug }}
                className="services-card-link"
              >
                <article className="services-card">
                  {service.imageUrl ? (
                    <div className="services-card-image">
                      <img src={service.imageUrl} alt={service.imageAlt ?? ""} loading="lazy" />
                    </div>
                  ) : null}
                  <div className="services-card-copy">
                    <h2>{service.title}</h2>
                    <p>{service.summary}</p>
                    <span className="services-card-action">
                      Learn more <ArrowUpRight aria-hidden="true" size={17} />
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="services-process" aria-labelledby="services-process-title">
        <div className="services-shell">
          <div className="services-process-heading">
            <p className="services-eyebrow">A clear plan from the start</p>
            <h2 id="services-process-title">How we scope &amp; deliver</h2>
          </div>
          <ol className="services-process-grid">
            {PROCESS_STEPS.map(({ number, title, body, Icon }) => (
              <li className="services-process-step" key={number}>
                <div className="services-step-topline">
                  <span>{number}</span>
                  <Icon aria-hidden="true" size={22} strokeWidth={1.7} />
                </div>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="services-cta-section" aria-labelledby="services-cta-title">
        <div className="services-shell">
          <div className="services-cta">
            <div className="services-cta-copy">
              <p className="services-cta-eyebrow">Start with a clear brief</p>
              <h2 id="services-cta-title">Planning a build or renovation in Chennai?</h2>
              <p>Share your plot details or floor plan for a structured scope and estimate.</p>
            </div>
            <div className="services-cta-actions">
              <Link to="/consultation" className="services-cta-primary">
                Book a Free Consultation <ArrowRight aria-hidden="true" size={18} />
              </Link>
              <Link to="/projects" className="services-cta-secondary">
                View Past Projects
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
