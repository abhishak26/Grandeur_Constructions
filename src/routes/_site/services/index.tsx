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
              className={`services-hero-image${index === heroSlideIndex ? " is-active" : ""}`}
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
            {servicesFull.map((service, index) => {
              const image = service.imageUrl || SERVICE_HERO_FALLBACKS[index % SERVICE_HERO_FALLBACKS.length];
              return (
                <article className="services-card" key={service.id}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: service.slug }}
                    className="services-card-image"
                    aria-label={`View ${service.title} details`}
                  >
                    <img src={image} alt={service.imageAlt || `${service.title} service photo`} loading="lazy" />
                  </Link>
                  <div className="services-card-copy">
                    <h2>
                      <Link to="/services/$slug" params={{ slug: service.slug }} className="services-card-title">
                        {service.title}
                      </Link>
                    </h2>
                    <p>{service.summary}</p>
                    <Link to="/services/$slug" params={{ slug: service.slug }} className="services-card-action">
                      Learn more <ArrowUpRight aria-hidden="true" size={17} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
