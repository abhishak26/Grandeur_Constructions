import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  Bath,
  BedDouble,
  Building2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Palette,
  Ruler,
} from "lucide-react";
import { useState } from "react";
import { RichText } from "@/components/site/bits";
import { categoryLabel } from "@/lib/company";
import { formatDay } from "@/lib/format";
import { getProject } from "@/lib/public.functions";
import { PROJECT_SHOWCASE } from "@/lib/project-showcase";
import { EnquiryForm } from "@/components/site/forms";

export const Route = createFileRoute("/_site/projects/$slug")({
  loader: async ({ params }) => {
    const showcaseProject = PROJECT_SHOWCASE.find((project) => project.slug === params.slug);
    if (showcaseProject) return { project: showcaseProject };
    const data = await getProject({ data: params.slug });
    if (!data) throw notFound();
    return data;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.project.name ?? "Project"} · Grandeur Constructions` },
      {
        name: "description",
        content: loaderData?.project.description.slice(0, 160) ?? "Project by Grandeur Constructions.",
      },
    ],
  }),
  component: ProjectPage,
});

function ProjectPage() {
  const { project } = Route.useLoaderData();
  const [active, setActive] = useState(0);
  const image = project.images[active] ?? project.images[0];
  const completion = formatDay(project.completionDate);
  const showcaseDetails = "plotSize" in project ? project : null;

  function changeImage(direction: number) {
    setActive((current) => (current + direction + project.images.length) % project.images.length);
  }

  return (
    <article className="project-detail-page mx-auto max-w-7xl px-4 py-6 md:px-6 md:py-8">
      <p className="text-xs font-semibold tracking-widest text-ink-soft uppercase">
        <Link to="/projects">Projects</Link>
      </p>
      <div className="mt-2 grid gap-6 lg:grid-cols-2">
        <div className="project-detail-gallery">
          <div className="project-detail-image-stage">
            {image ? (
              <img src={image.url} alt={image.alt ?? ""} className="project-detail-image" />
            ) : (
              <div className="grid h-full place-items-center text-sm text-ink-soft">No photograph yet</div>
            )}
            {image ? (
              <div className="project-image-watermark" aria-hidden="true">
                <span>Grandeur Constructions</span>
              </div>
            ) : null}
            {project.images.length > 1 ? (
              <>
                <button
                  type="button"
                  className="project-detail-gallery-arrow project-detail-gallery-arrow-prev"
                  aria-label="Previous project image"
                  onClick={() => changeImage(-1)}
                >
                  <ChevronLeft aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="project-detail-gallery-arrow project-detail-gallery-arrow-next"
                  aria-label="Next project image"
                  onClick={() => changeImage(1)}
                >
                  <ChevronRight aria-hidden="true" />
                </button>
                <p className="project-detail-gallery-count" aria-live="polite">
                  {active + 1} / {project.images.length}
                </p>
              </>
            ) : null}
          </div>
          {project.images.length > 1 ? (
            <ul className="mt-2 flex gap-2 overflow-x-auto">
              {project.images.map((item, index) => (
                <li key={item.url}>
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    className="project-detail-thumbnail overflow-hidden rounded-xl"
                  >
                    <img src={item.url} alt="" className="h-12 w-20 object-contain" />
                    <span className="project-image-watermark project-image-watermark-small" aria-hidden="true">
                      <span>Grandeur Constructions</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div>
          <p className="text-xs font-semibold tracking-widest text-primary uppercase">
            {categoryLabel(project.category)}
          </p>
          <h1 className="mt-2 font-display text-4xl text-secondary md:text-5xl">{project.name}</h1>
          {project.location ? (
            <p className="project-detail-location">
              <MapPin aria-hidden="true" />
              <span>{project.location}</span>
            </p>
          ) : null}
          <dl className="project-detail-specs">
            {showcaseDetails ? (
              <>
                <div className="project-detail-spec">
                  <Ruler aria-hidden="true" />
                  <div>
                    <dt>Plot Size</dt>
                    <dd>{showcaseDetails.plotSize}</dd>
                  </div>
                </div>
                <div className="project-detail-spec">
                  <Building2 aria-hidden="true" />
                  <div>
                    <dt>Built-up Area</dt>
                    <dd>{showcaseDetails.builtUpArea}</dd>
                  </div>
                </div>
                <div className="project-detail-spec">
                  <Building2 aria-hidden="true" />
                  <div>
                    <dt>Floors</dt>
                    <dd>{showcaseDetails.floors}</dd>
                  </div>
                </div>
                <div className="project-detail-spec">
                  <BedDouble aria-hidden="true" />
                  <div>
                    <dt>Bedrooms</dt>
                    <dd>{showcaseDetails.bedrooms}</dd>
                  </div>
                </div>
                <div className="project-detail-spec">
                  <Bath aria-hidden="true" />
                  <div>
                    <dt>Bathrooms</dt>
                    <dd>{showcaseDetails.bathrooms}</dd>
                  </div>
                </div>
                <div className="project-detail-spec">
                  <Palette aria-hidden="true" />
                  <div>
                    <dt>Style</dt>
                    <dd>{showcaseDetails.style}</dd>
                  </div>
                </div>
              </>
            ) : null}
            {!showcaseDetails && project.progress != null ? (
              <div>
                <dt className="font-semibold text-secondary">Progress on record</dt>
                <dd className="text-ink-soft">{project.progress}%</dd>
              </div>
            ) : null}
            {!showcaseDetails && completion ? (
              <div>
                <dt className="font-semibold text-secondary">Completion date</dt>
                <dd className="text-ink-soft">{completion}</dd>
              </div>
            ) : null}
          </dl>
          <RichText text={project.description} className="mt-4" />
          <div className="project-detail-enquiry">
            <EnquiryForm compact />
          </div>
        </div>
      </div>
    </article>
  );
}
