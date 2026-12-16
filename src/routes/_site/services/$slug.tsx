import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Button, RichText } from "@/components/site/bits";
import { ImageGallery } from "@/components/site/image-gallery";
import { COMPANY } from "@/lib/company";
import { COMPLETED_SITE_IMAGES } from "@/lib/completed-site-images";
import { PROJECT_PHOTOS } from "@/lib/project-showcase";
import { getService } from "@/lib/public.functions";
import "@/styles/services.css";

const SERVICE_PROJECT_IMAGES = PROJECT_PHOTOS.map(({ url, alt }) => ({ src: url, alt }));

const SERVICE_BACKGROUND_FALLBACKS: Record<string, string> = {
  "residential-construction": "/media/residential.jpg",
  "commercial-construction": "/media/commercial.jpg",
  "interior-design": "/media/interior.jpg",
  "turnkey-construction": "/media/structure.jpg",
  renovation: "/media/facade.jpg",
};

export const Route = createFileRoute("/_site/services/$slug")({
  loader: async ({ params }) => {
    const data = await getService({ data: params.slug });
    if (!data) throw notFound();
    return data;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.service.title ?? "Service"} · Grandeur Constructions` },
      { name: "description", content: loaderData?.service.summary ?? "" },
    ],
  }),
  component: ServicePage,
});

function ServicePage() {
  const { service } = Route.useLoaderData();
  const backgroundImage =
    service.imageUrl || SERVICE_BACKGROUND_FALLBACKS[service.slug] || "/media/hero-work.jpg";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    provider: { "@type": "GeneralContractor", name: COMPANY.name },
    areaServed: "Chennai",
  };
  return (
    <article className="service-detail-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="service-detail-hero" aria-labelledby="service-detail-title">
        <div className="service-detail-background" aria-hidden="true">
          <img src={backgroundImage} alt="" />
          <div className="service-detail-shade" />
        </div>
        <div className="service-detail-content">
          <Link to="/services" className="service-detail-back">
            Services
          </Link>
          <h1 id="service-detail-title">{service.title}</h1>
          <p className="service-detail-summary">{service.summary}</p>
          <RichText text={service.description} className="service-detail-copy" />
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/contact">Get a Quote</Button>
          </div>
        </div>
      </section>
      {service.slug === "interior-design" ? (
        <div className="service-completed-gallery">
          <ImageGallery
            images={COMPLETED_SITE_IMAGES}
            className="service-completed-images"
            label="Interior design photos"
          />
        </div>
      ) : (
        <div className="service-completed-gallery">
          <ImageGallery
            images={SERVICE_PROJECT_IMAGES}
            className="service-project-images"
            label={`${service.title} project photos`}
          />
        </div>
      )}
    </article>
  );
}
