import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDownRight, Bath, BedDouble, Building2, MapPin, Ruler } from "lucide-react";
import { useState } from "react";
import { categoryLabel } from "@/lib/company";
import { PROJECT_SHOWCASE } from "@/lib/project-showcase";

export const Route = createFileRoute("/_site/projects/")({
  loader: () => PROJECT_SHOWCASE,
  head: () => ({
    meta: [
      { title: "Projects · Grandeur Constructions" },
      {
        name: "description",
        content: "Explore sample residential projects by Grandeur Constructions.",
      },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const projects = Route.useLoaderData();
  const [visibleCount, setVisibleCount] = useState(9);
  return (
    <>
      <section className="projects-hero" aria-labelledby="projects-hero-title">
        <div className="projects-hero-content">
          <h1 id="projects-hero-title">Our Projects</h1>
          <p className="projects-hero-categories" aria-label="Residential, Commercial, Interior Design">
            <span>Residential</span>
            <span aria-hidden="true">|</span>
            <span>Commercial</span>
            <span aria-hidden="true">|</span>
            <span>Interior Design</span>
          </p>
        </div>
      </section>
      <div className="projects-page-content mx-auto max-w-7xl px-5 py-12 md:px-8">
        <ul className="project-showcase-grid">
          {projects.slice(0, visibleCount).map((project) => {
            const image = project.images[0];
            return (
              <li key={project.id}>
                <Link
                  to="/projects/$slug"
                  params={{ slug: project.slug }}
                  className="project-showcase-card group"
                >
                  <div className="project-showcase-image">
                    <img src={image.url} alt={image.alt} loading="lazy" />
                    <div className="project-image-watermark" aria-hidden="true">
                      <span>Grandeur Constructions</span>
                    </div>
                  </div>
                  <article className="project-showcase-details">
                    <h2>{project.name}</h2>
                    <p className="project-showcase-location">
                      <MapPin aria-hidden="true" />
                      <span>{project.location}</span>
                    </p>
                    <div className="project-showcase-specs">
                      <p>
                        <Ruler aria-hidden="true" />
                        <span>Plot Size: <strong>{project.plotSize}</strong></span>
                      </p>
                      <p>
                        <Building2 aria-hidden="true" />
                        <span>Built-up Area: <strong>{project.builtUpArea}</strong></span>
                        <span>Floors: <strong>{project.floors}</strong></span>
                      </p>
                      <p>
                        <BedDouble aria-hidden="true" />
                        <span>Bedrooms: <strong>{project.bedrooms}</strong></span>
                        <Bath aria-hidden="true" />
                        <span>Bathrooms: <strong>{project.bathrooms}</strong></span>
                      </p>
                    </div>
                    <p className="project-showcase-style">
                      Style: <strong>{project.style}</strong>
                    </p>
                    <span className="sr-only">{categoryLabel(project.category)} project</span>
                  </article>
                </Link>
              </li>
            );
          })}
        </ul>
        {visibleCount < projects.length ? (
          <div className="project-load-more-wrap">
            <button
              type="button"
              className="project-load-more"
              onClick={() => setVisibleCount((count) => Math.min(count + 3, projects.length))}
            >
              View More
              <ArrowDownRight aria-hidden="true" size={18} />
            </button>
          </div>
        ) : null}
      </div>
    </>
  );
}
