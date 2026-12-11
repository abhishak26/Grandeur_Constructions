import { Link } from "@tanstack/react-router";
import * as Accordion from "@radix-ui/react-accordion";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Button, EmptyState } from "@/components/site/bits";
import { formatBlogDate } from "@/components/site/blog";
import { EnquiryForm } from "@/components/site/forms";
import { COMPANY } from "@/lib/company";
import type { getHome, getPosts } from "@/lib/public.functions";

type HomeData = Awaited<ReturnType<typeof getHome>> & {
  blogPosts: Awaited<ReturnType<typeof getPosts>>["posts"];
};

function LeadCaptureModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setOpen(true), 10000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("lead-modal-open");
    document.documentElement.classList.add("lead-modal-open");
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("lead-modal-open");
      document.documentElement.classList.remove("lead-modal-open");
    };
  }, [open]);

  function closeModal() {
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div className="lead-modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) closeModal();
    }}>
      <section
        className="lead-modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lead-modal-title"
      >
        <button type="button" className="lead-modal-close" aria-label="Close quote form" onClick={closeModal}>
          <span aria-hidden="true">✕</span>
        </button>
        <div className="lead-modal-form">
          <div className="lead-modal-form-header">
            <p id="lead-modal-title">Get a free quote !!</p>
          </div>
          <div className="lead-modal-form-body">
            <EnquiryForm compact />
          </div>
        </div>
        <aside className="lead-modal-brand">
          <img src="/media/grandeur-logo.png" alt="Grandeur Constructions" />
          <h2>
            <span className="lead-modal-brand-line">Home</span>
            <span className="lead-modal-brand-line">Construction <strong>Experts</strong></span>
            <span className="lead-modal-brand-line">In <b>India</b></span>
          </h2>
        </aside>
      </section>
    </div>
  );
}

const EXTRA_HERO_SLIDES = [
  {
    imageUrl: "/media/interior.jpg",
    alt: "Bright, finished interior with considered details.",
  },
  {
    imageUrl: "/media/commercial.jpg",
    alt: "Contemporary commercial space designed for modern work.",
  },
] as const;

function HeroMedia({
  slides,
  index,
  onIndexChange,
}: {
  slides: HomeData["slides"];
  index: number;
  onIndexChange: (nextIndex: number | ((currentIndex: number) => number)) => void;
}) {
  const reduce = useReducedMotion();
  const frames = (slides.length ? slides : [{ imageUrl: "/media/hero-home.jpg", alt: "Contemporary residence" }]).concat(
    EXTRA_HERO_SLIDES,
  );

  return (
    <div className="absolute inset-0 overflow-hidden bg-secondary">
      {frames.map((slide, slideIndex) => (
        <img
          key={slide.imageUrl + slideIndex}
          src={slide.imageUrl}
          alt={slide.alt ?? ""}
          className={`hero-slide-image pointer-events-none absolute inset-0 h-full w-full object-cover brightness-105 ${
            slideIndex === index ? (reduce ? "hero-slide-image-static-active" : "hero-slide-image-active") : ""
          }`}
          fetchPriority={slideIndex === 0 ? "high" : "auto"}
          onAnimationEnd={(event) => {
            if (reduce || event.animationName !== "hero-ken-burns") return;
            onIndexChange((current) =>
              current === slideIndex ? (current + 1) % frames.length : current,
            );
          }}
        />
      ))}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-secondary/70 via-secondary/55 to-secondary/40" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-secondary/35 via-transparent to-transparent" />
    </div>
  );
}

const HERO_SLIDE_COPY = [
  { heading: "Build the home you've been imagining" },
  { heading: "Make your business stand out" },
  { heading: "Turn your vision into a space you'll love" },
  { heading: "Create interiors that feel like you" },
  { heading: "Give your business a better space" },
] as const;

const PARTNER_LOGOS = [
  { name: "SAP", src: "https://cdn.simpleicons.org/sap" },
  { name: "Uber", src: "https://cdn.simpleicons.org/uber" },
  { name: "Verizon", src: "https://cdn.simpleicons.org/verizon" },
  { name: "Yale", src: "https://cdn.simpleicons.org/yale" },
  { name: "Panasonic", src: "https://cdn.simpleicons.org/panasonic" },
  { name: "Google", src: "https://cdn.simpleicons.org/google" },
  { name: "Siemens", src: "https://cdn.simpleicons.org/siemens" },
  { name: "Bosch", src: "https://cdn.simpleicons.org/bosch" },
  { name: "3M", src: "https://cdn.simpleicons.org/3m" },
  { name: "Tata", src: "https://cdn.simpleicons.org/tata" },
  { name: "Havells", src: "https://cdn.simpleicons.org/havells" },
  { name: "Caterpillar", src: "https://cdn.simpleicons.org/caterpillar" },
] as const;

function PartnerLogoMarquee() {
  const rows = [PARTNER_LOGOS, [...PARTNER_LOGOS].reverse()] as const;
  return (
    <section className="partner-marquee" aria-label="Trusted material and design partners">
      <div className="mx-auto max-w-7xl px-5 pt-10 text-center md:px-8">
        <h2 className="partner-marquee-title">Our partners</h2>
      </div>
      <div className="partner-marquee-window mt-6">
        {rows.map((row, rowIndex) => (
          <div className={`partner-marquee-track ${rowIndex === 1 ? "partner-marquee-track-reverse" : ""}`} key={rowIndex}>
            {[...row, ...row].map((logo, index) => (
              <div
                className="partner-logo-tile"
                key={`${rowIndex}-${logo.name}-${index}`}
                aria-hidden={index >= row.length}
              >
                <span className="partner-logo-fallback" hidden aria-hidden="true">{logo.name}</span>
                <img
                  src={logo.src}
                  alt={index >= row.length ? "" : logo.name}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.hidden = true;
                    const fallback = event.currentTarget.previousElementSibling;
                    if (fallback instanceof HTMLElement) fallback.hidden = false;
                  }}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

const COMPLETED_PROJECT_IMAGES = [
  { src: "/media/completed-site-2.webp", alt: "Carved wooden entrance door in a completed home." },
  { src: "/media/completed-site-3.webp", alt: "Interior staircase with glass railing and dining area." },
  { src: "/media/completed-site-5.webp", alt: "Living room with a marble media wall and wood accents." },
  { src: "/media/completed-site-11.webp", alt: "Bright residential interior with glass-fronted display cabinets." },
  { src: "/media/completed-site-12.webp", alt: "Kitchen with pink cabinetry and open drawers." },
  { src: "/media/completed-site-14.webp", alt: "Living area with display cabinetry and a feature wall." },
  { src: "/media/completed-site-17.webp", alt: "Living room with a marble feature wall and wood paneling." },
  { src: "/media/completed-site-18.webp", alt: "Residential interior with custom cabinetry and warm lighting." },
] as const;

const OUR_PROJECTS = [
  {
    src: "/media/our-project-pergola.webp",
    alt: "Simple pergola project.",
  },
  {
    src: "/media/our-project-lalitha.webp",
    alt: "Residential project at Vinyagapuram for Lalitha Udhyaumar.",
  },
  {
    src: "/media/our-project-dharani.webp",
    alt: "Dharani Balan's house.",
  },
  {
    src: "/media/our-project-swetha.webp",
    alt: "Mrs. Swetha Hemnath's G+2 residential building.",
  },
] as const;

type ProcessVisual = { src: string; alt: string };

const PROCESS_STEP_VISUALS = [
  { src: "/media/hero-home.jpg", alt: "A contemporary home set among mature trees." },
  { src: "/media/design.jpg", alt: "An architect reviewing a drawing with a ruler." },
  { src: "/media/facade.jpg", alt: "A considered modern building facade." },
  { src: "/media/completed-project-02.webp", alt: "A residential design prepared for review." },
  { src: "/media/site.jpg", alt: "A construction team working on a building site." },
  { src: "/media/completed-site-17.webp", alt: "A finished living room with custom cabinetry and warm lighting." },
] satisfies readonly ProcessVisual[];

function ProcessScrollSection({
  steps,
}: {
  steps: HomeData["steps"];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !pin || !viewport || !track) return;

    let horizontalDistance = 0;
    let animationFrame = 0;

    const updatePosition = () => {
      animationFrame = 0;
      const verticalDistance = Math.max(0, section.offsetHeight - pin.offsetHeight);
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const progress = verticalDistance
        ? Math.min(1, Math.max(0, (window.scrollY - sectionTop) / verticalDistance))
        : 0;
      track.style.transform = `translate3d(${-horizontalDistance * progress}px, 0, 0)`;
    };

    const measure = () => {
      if (prefersReducedMotion) {
        section.style.height = `${pin.offsetHeight}px`;
        viewport.style.overflowX = "auto";
        track.style.transform = "none";
        return;
      }

      viewport.style.overflowX = "hidden";
      horizontalDistance = Math.max(0, track.scrollWidth - viewport.clientWidth);
      section.style.height = `${pin.offsetHeight + horizontalDistance}px`;
      updatePosition();
    };

    const onScroll = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(updatePosition);
    };

    const observer = new ResizeObserver(measure);
    observer.observe(pin);
    observer.observe(viewport);
    observer.observe(track);
    window.addEventListener("resize", measure, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    measure();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, [prefersReducedMotion, steps.length]);

  return (
    <section ref={sectionRef} className="process-scroll-section" aria-labelledby="process-title">
      <div ref={pinRef} className="process-scroll-pin">
        <div className="process-scroll-layout">
          <div
            ref={viewportRef}
            className="process-scroll-viewport"
            role="region"
            aria-label="Our process steps"
            tabIndex={0}
          >
            <div ref={trackRef} className="process-scroll-track">
              <div className="process-scroll-intro">
                <h2 id="process-title" className="process-scroll-heading font-display font-bold text-secondary">
                  Our process
                </h2>
                <p className="process-scroll-subtitle">Six steps, from first visit to handover.</p>
              </div>
              <ol className="process-scroll-list">
                {steps.map((step, index) => {
                  const visual = PROCESS_STEP_VISUALS[index % PROCESS_STEP_VISUALS.length];

                  return (
                    <li
                      className={`process-step-card process-step-card-${(index % PROCESS_STEP_VISUALS.length) + 1}`}
                      key={step.title}
                    >
                      <figure className="process-step-visual">
                        <img
                          src={visual.src}
                          alt={visual.alt}
                          loading={index < 2 ? "eager" : "lazy"}
                          decoding="async"
                        />
                      </figure>
                      <div className="process-step-copy">
                        <span className="process-step-number" aria-hidden="true">
                          {String(step.number).padStart(2, "0")}
                        </span>
                        <div className="process-step-text">
                          <h3 className="process-step-title">{step.title}</h3>
                          <p className="process-step-description">{step.body}</p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeView({ data }: { data: HomeData }) {
  const { settings, home, services } = data;
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);
  const [hoveredServiceIndex, setHoveredServiceIndex] = useState<number | null>(null);
  const [activeGallery, setActiveGallery] = useState<{
    kind: "projects" | "completed";
    index: number;
  } | null>(null);
  const completedGalleryDialogRef = useRef<HTMLDialogElement | null>(null);
  const completedGalleryTriggerRef = useRef<HTMLButtonElement | null>(null);
  const completedGalleryCloseRef = useRef<HTMLButtonElement | null>(null);
  const completedGallerySwipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const projectGalleryImages = OUR_PROJECTS;
  const projectTiles = OUR_PROJECTS.map((project, galleryIndex) => ({ project, galleryIndex }));
  const activeGalleryImages =
    activeGallery?.kind === "projects" ? projectGalleryImages : COMPLETED_PROJECT_IMAGES;
  const isGalleryOpen = activeGallery !== null;
  const heroCopy = HERO_SLIDE_COPY[heroSlideIndex] ?? HERO_SLIDE_COPY[0];

  useEffect(() => {
    if (!isGalleryOpen) return;
    const dialog = completedGalleryDialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
      completedGalleryCloseRef.current?.focus();
    }
    document.documentElement.classList.add("completed-gallery-lightbox-open");
    document.body.classList.add("completed-gallery-lightbox-open");

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        setActiveGallery((gallery) =>
          gallery === null
            ? null
            : { ...gallery, index: (gallery.index + 1) % activeGalleryImages.length },
        );
      } else if (event.key === "ArrowLeft") {
        setActiveGallery((gallery) =>
          gallery === null
            ? null
            : {
                ...gallery,
                index: (gallery.index - 1 + activeGalleryImages.length) % activeGalleryImages.length,
              },
        );
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.documentElement.classList.remove("completed-gallery-lightbox-open");
      document.body.classList.remove("completed-gallery-lightbox-open");
    };
  }, [isGalleryOpen]);

  function closeCompletedGallery() {
    setActiveGallery(null);
    window.requestAnimationFrame(() => completedGalleryTriggerRef.current?.focus());
  }

  function changeCompletedImage(direction: number) {
    setActiveGallery((gallery) =>
      gallery === null
        ? null
        : {
            ...gallery,
            index: (gallery.index + direction + activeGalleryImages.length) % activeGalleryImages.length,
          },
    );
  }
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: settings.companyName,
    slogan: settings.tagline,
    description: home.heroDescription,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.street,
      addressLocality: COMPANY.locality,
      addressRegion: COMPANY.region,
      postalCode: COMPANY.postalCode,
      addressCountry: "IN",
    },
    areaServed: "Chennai",
    telephone: COMPANY.phone,
    ...(settings.email ? { email: settings.email } : {}),
    ...(settings.publicSiteUrl ? { url: settings.publicSiteUrl } : {}),
  };

  return (
    <div className="home-view">
      <LeadCaptureModal />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="hero-carousel relative overflow-hidden bg-secondary text-background">
        <HeroMedia slides={data.slides} index={heroSlideIndex} onIndexChange={setHeroSlideIndex} />
        <div className="hero-carousel-content relative mx-auto flex w-full items-center justify-center px-5 py-16 md:px-8">
          <div className="w-full text-center">
            <h1 key={heroSlideIndex} className="hero-slide-copy w-full font-display text-4xl leading-tight text-background md:text-6xl">
              {heroCopy.heading}
            </h1>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button to={home.primaryCtaHref}>{home.primaryCtaText}</Button>
              <Button to={home.secondaryCtaHref} variant="ghost">
                {home.secondaryCtaText}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="home-services-section" aria-labelledby="home-services-title">
        <div className="home-services-inner">
          <h2 id="home-services-title" className="completed-gallery-title text-center">
            Our services
          </h2>
          {services.length ? (
            <div className="home-service-panels" onPointerLeave={() => setHoveredServiceIndex(null)}>
              {services.map((service, index) => {
                const isActive = activeServiceIndex === index;
                const infoId = `home-service-info-${index}`;
                return (
                  <article
                    key={service.id}
                    className={`home-service-panel${isActive ? " is-active" : ""}${hoveredServiceIndex === index ? " is-hovered" : ""}`}
                    onPointerEnter={() => setHoveredServiceIndex(index)}
                  >
                    {service.imageUrl ? (
                      <img src={service.imageUrl} alt="" loading={index < 2 ? "eager" : "lazy"} />
                    ) : null}
                    <span className="home-service-shade" aria-hidden="true" />
                    <span className="home-service-vertical-title" aria-hidden="true">
                      {service.title}
                    </span>
                    <button
                      type="button"
                      className="home-service-toggle"
                      aria-label={`Show ${service.title} details`}
                      aria-expanded={isActive}
                      aria-controls={`${infoId}-action`}
                      onClick={() => setActiveServiceIndex(index)}
                    />
                    <span className="home-service-info" id={infoId}>
                      <span className="home-service-info-title">{service.title}</span>
                      <Link
                        to="/services/$slug"
                        params={{ slug: service.slug }}
                        className="home-service-link"
                        id={`${infoId}-action`}
                      >
                        Explore service <ArrowUpRight aria-hidden="true" />
                      </Link>
                    </span>
                    <Link
                      to="/services/$slug"
                      params={{ slug: service.slug }}
                      aria-label={`${service.title}, explore service`}
                      className="home-service-panel-link"
                    >
                      <span className="sr-only">Explore {service.title}</span>
                    </Link>
                  </article>
                );
              })}
            </div>
          ) : (
            <EmptyState
              title="Services are not available"
              body="Please check back soon for the studio's current service details."
            />
          )}
        </div>
      </section>

      <section className="completed-gallery-section pb-10 md:pb-12" aria-labelledby="our-projects-title">
        <header className="completed-gallery-header">
          <h2 id="our-projects-title">Our projects</h2>
        </header>
        <div className="completed-gallery-grid home-our-projects-grid">
          {projectTiles.map(({ project, galleryIndex }) => (
            <button
              type="button"
              className="completed-gallery-tile"
              key={project.src}
              aria-label={`Open project photo ${galleryIndex + 1}: ${project.alt}`}
              onClick={(event) => {
                completedGalleryTriggerRef.current = event.currentTarget;
                setActiveGallery({ kind: "projects", index: galleryIndex });
                window.requestAnimationFrame(() => completedGalleryCloseRef.current?.focus());
              }}
            >
              <img src={project.src} alt={project.alt} loading="lazy" />
              <div className="completed-gallery-watermark" aria-hidden="true">
                <span>Grandeur Constructions</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="completed-gallery-section" aria-labelledby="completed-projects-title">
        <header className="completed-gallery-header">
          <h2 id="completed-projects-title">Our Completed Site Pictures</h2>
        </header>
        <div className="completed-gallery-grid">
          {COMPLETED_PROJECT_IMAGES.map((image, index) => (
            <button
              type="button"
              className="completed-gallery-tile"
              key={image.src}
              aria-label={`Open photo ${index + 1}: ${image.alt}`}
              onClick={(event) => {
                completedGalleryTriggerRef.current = event.currentTarget;
                setActiveGallery({ kind: "completed", index });
                window.requestAnimationFrame(() => completedGalleryCloseRef.current?.focus());
              }}
            >
              <img src={image.src} alt={image.alt} loading={index < 4 ? "eager" : "lazy"} />
              <div className="completed-gallery-watermark" aria-hidden="true">
                <span>Grandeur Constructions</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {activeGallery !== null ? (
        <dialog
          ref={completedGalleryDialogRef}
          className="completed-gallery-lightbox"
          aria-label={activeGallery.kind === "projects" ? "Project photos" : "Completed site photos"}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeCompletedGallery();
          }}
          onCancel={(event) => {
            event.preventDefault();
            closeCompletedGallery();
          }}
        >
          <section className="completed-gallery-lightbox-content">
            <header className="completed-gallery-lightbox-header">
              <p>{activeGalleryImages[activeGallery.index].alt}</p>
              <button
                type="button"
                ref={completedGalleryCloseRef}
                className="completed-gallery-lightbox-control"
                aria-label="Close photo viewer"
                onClick={closeCompletedGallery}
              >
                <X aria-hidden="true" />
              </button>
            </header>
            <div className="completed-gallery-lightbox-stage">
              <button
                type="button"
                className="completed-gallery-lightbox-control"
                aria-label="Previous photo"
                onClick={() => changeCompletedImage(-1)}
              >
                <ChevronLeft aria-hidden="true" />
              </button>
              <div
                className="completed-gallery-lightbox-media"
                onPointerDown={(event) => {
                  completedGallerySwipeStartRef.current = { x: event.clientX, y: event.clientY };
                }}
                onPointerUp={(event) => {
                  const start = completedGallerySwipeStartRef.current;
                  completedGallerySwipeStartRef.current = null;
                  if (!start) return;
                  const deltaX = event.clientX - start.x;
                  const deltaY = event.clientY - start.y;
                  if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
                    changeCompletedImage(deltaX < 0 ? 1 : -1);
                  }
                }}
                onPointerCancel={() => {
                  completedGallerySwipeStartRef.current = null;
                }}
              >
                <img
                  src={activeGalleryImages[activeGallery.index].src}
                  alt={activeGalleryImages[activeGallery.index].alt}
                />
              </div>
              <button
                type="button"
                className="completed-gallery-lightbox-control"
                aria-label="Next photo"
                onClick={() => changeCompletedImage(1)}
              >
                <ChevronRight aria-hidden="true" />
              </button>
            </div>
            <p className="completed-gallery-lightbox-counter" aria-live="polite">
              {activeGallery.index + 1} / {activeGalleryImages.length}
            </p>
          </section>
        </dialog>
      ) : null}

      <ProcessScrollSection
        steps={data.steps}
      />

      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-12 text-center md:px-8 md:py-14">
          <h2 className="font-display text-3xl font-bold text-secondary md:text-5xl">Testimonials</h2>
          <div className="mt-6">
            {data.testimonials.length ? (
              <TestimonialRow items={data.testimonials} />
            ) : (
              <EmptyState
                title="No published testimonials"
                body="Client feedback is shown only when it is entered and published. This space stays empty until then."
              />
            )}
          </div>
        </div>
      </section>

      <PartnerLogoMarquee />

      <section className="mx-auto max-w-6xl px-5 pt-12 pb-5 md:px-8 md:pt-14 md:pb-6">
        <h2 className="text-center font-display text-3xl font-bold text-secondary md:text-5xl">Frequently asked questions</h2>
        <Accordion.Root type="single" collapsible className="mx-auto mt-6 w-full divide-y divide-line border-y border-line">
          {data.faqs.map((faq) => (
            <Accordion.Item key={faq.question} value={faq.question}>
              <Accordion.Header>
                <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 py-5 text-left font-display text-lg text-secondary md:whitespace-nowrap md:text-xl">
                  {faq.question}
                  <ChevronDown className="faq-chevron size-5 shrink-0 text-primary" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="faq-content overflow-hidden text-ink-soft">
                <div className="pb-5 text-left leading-relaxed">{faq.answer}</div>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </section>
      <HomeBlogsSection posts={data.blogPosts} />
    </div>
  );
}

function HomeBlogsSection({ posts }: { posts: HomeData["blogPosts"] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  if (!posts.length) return null;

  function scrollBlogs(direction: number) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth, behavior: "smooth" });
  }

  return (
    <section className="home-blog-section" aria-labelledby="home-blogs-heading">
      <header className="home-blog-header">
        <h2 id="home-blogs-heading">Blogs</h2>
        <div className="home-blog-controls">
          <button type="button" aria-label="Previous blogs" onClick={() => scrollBlogs(-1)}>
            <ChevronLeft aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next blogs" onClick={() => scrollBlogs(1)}>
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      </header>
      <div className="home-blog-track" ref={trackRef}>
        {posts.slice(0, 8).map((post) => (
          <article className="home-blog-card" key={post.slug}>
            <Link to="/blog/$slug" params={{ slug: post.slug }} className="home-blog-image">
              <img src={post.featuredImage || "/media/hero-work.jpg"} alt={post.title} loading="lazy" />
            </Link>
            <p className="home-blog-date">{formatBlogDate(post.publishedAt)}</p>
            <h3>
              <Link to="/blog/$slug" params={{ slug: post.slug }}>{post.title}</Link>
            </h3>
            <Link to="/blog/$slug" params={{ slug: post.slug }} className="home-blog-read-more">
              Read more <ArrowUpRight aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
      <div className="home-blog-footer">
        <Link to="/blog">View all blogs <ArrowUpRight aria-hidden="true" /></Link>
      </div>
    </section>
  );
}

function TestimonialRow({ items }: { items: HomeData["testimonials"] }) {
  const [index, setIndex] = useState(0);
  const item = items[index];
  if (!item) return null;
  return (
    <div className="rounded-3xl bg-background p-8 text-center md:p-12">
      <blockquote className="mx-auto max-w-3xl font-display text-3xl leading-snug text-secondary md:text-4xl">
        “{item.quote}”
      </blockquote>
      <p className="mt-6 text-sm text-ink-soft">
        <span className="font-semibold text-secondary">{item.authorName}</span>
        {item.authorRole ? ` · ${item.authorRole}` : ""}
        {item.location ? ` · ${item.location}` : ""}
      </p>
      {items.length > 1 ? (
        <div className="mt-8 flex justify-center gap-3">
          <button
            type="button"
            className="min-h-11 rounded-full border border-line px-4 text-sm"
            onClick={() => setIndex((current) => (current - 1 + items.length) % items.length)}
          >
            Previous
          </button>
          <button
            type="button"
            className="min-h-11 rounded-full bg-secondary px-4 text-sm text-background"
            onClick={() => setIndex((current) => (current + 1) % items.length)}
          >
            Next
          </button>
          <div className="ml-2 flex items-center gap-2" aria-label="Testimonial slides">
            {items.map((testimonial, dotIndex) => (
              <button
                key={testimonial.authorName}
                type="button"
                aria-label={`Show testimonial ${dotIndex + 1}`}
                aria-current={dotIndex === index}
                className={`size-2.5 rounded-full ${dotIndex === index ? "bg-primary" : "bg-line"}`}
                onClick={() => setIndex(dotIndex)}
              />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
