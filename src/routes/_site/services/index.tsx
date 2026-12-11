import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { getServices } from "@/lib/public.functions";
import "@/styles/services.css";

const SERVICE_HERO_FALLBACKS = [
  "/media/residential.jpg",
  "/media/commercial.jpg",
  "/media/interior.jpg",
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
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const availableSlides = servicesFull.flatMap((service) => service.imageUrl ? [service.imageUrl] : []);
  const heroSlides = availableSlides.length ? availableSlides : SERVICE_HERO_FALLBACKS;
  const slideCount = heroSlides.length;

  useEffect(() => {
    if (slideCount < 2) return;
    const timer = window.setInterval(() => {
      setHeroSlideIndex((index) => (index + 1) % slideCount);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [slideCount]);

  return (
    <div className="services-page">
      <section className="services-hero" aria-labelledby="services-title">
        <div className="services-hero-slides" aria-hidden="true">
          {heroSlides.map((image, index) => (
            <img
              key={`${image}-${index}`}
              src={image}
              alt=""
              className={index === heroSlideIndex ? "is-active" : ""}
            />
          ))}
        </div>
        <div className="services-shell services-hero-content">
          <h1 id="services-title">Our services</h1>
          <p className="services-hero-categories" aria-label="Residential, Commercial, Interior Design">
            <span>Residential</span>
            <span aria-hidden="true">|</span>
            <span>Commercial</span>
            <span aria-hidden="true">|</span>
            <span>Interior Design</span>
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
    </div>
  );
}
