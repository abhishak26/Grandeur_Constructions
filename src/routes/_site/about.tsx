import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Compass, HardHat, Layers3, Ruler } from "lucide-react";
import { CompanyPageCta, CompanyPageHero } from "@/components/site/company-page";
import { getHome } from "@/lib/public.functions";

export const Route = createFileRoute("/_site/about")({
  loader: () => getHome(),
  head: () => ({
    meta: [
      { title: "About Us · Grandeur Constructions" },
      { name: "description", content: "Discover Grandeur Constructions, a Chennai building and design partner for homes, workplaces and interiors." },
    ],
  }),
  component: AboutPage,
});

const APPROACH = [
  { icon: Compass, title: "Start with your brief", body: "We discuss how you want to use the space, your priorities and the site conditions before shaping a practical direction." },
  { icon: Ruler, title: "Resolve the details", body: "Drawings and material discussions help align layout, light, ventilation and finishes with everyday needs." },
  { icon: HardHat, title: "Coordinate the build", body: "Site planning and regular conversations keep the work, decisions and next steps visible throughout construction." },
  { icon: Layers3, title: "Consider the handover", body: "Finishing details and the completed space are reviewed with its intended use and maintenance in mind." },
];

function AboutPage() {
  const { home, settings } = Route.useLoaderData();
  return (
    <>
      <CompanyPageHero label="About us" title="Building Trust. Creating Legacies." description="Thoughtful construction and design for homes and workplaces in Chennai." image="/media/hero-home.jpg" />
      <section className="company-content mx-auto grid max-w-7xl items-center gap-8 px-6 py-12 md:grid-cols-2 md:px-10 md:py-20">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-[#896100] uppercase">Who we are</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-secondary md:text-4xl">{home.aboutHeading || "A hands-on building partner in Chennai."}</h2>
          <p className="mt-5 leading-relaxed text-ink-soft">{home.aboutBody || "We help families and businesses move from an idea to a finished space through considered design and steady site coordination."}</p>
          <p className="mt-4 leading-relaxed text-ink-soft">Based in Chennai, {settings.companyName} brings residential construction, commercial spaces, interiors and renovation into one conversation. We approach each brief around the people who will use the space.</p>
          <Link to="/services" className="mt-6 inline-flex items-center gap-2 font-bold text-[#113470]">Explore our services <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <img src="/media/design.jpg" alt="Architectural drawings and design materials" className="h-64 w-full rounded-2xl object-cover md:h-96" />
      </section>
      <section className="bg-surface">
        <div className="company-content mx-auto grid max-w-7xl gap-6 px-6 py-12 md:grid-cols-2 md:px-10 md:py-16">
          {[
            ["Our mission", home.mission || "To make building feel clear, considered and dependable from the first meeting to handover."],
            ["Our vision", home.vision || "To create spaces that serve people well and remain practical as their needs change."],
          ].map(([title, body]) => (
            <article key={title} className="rounded-2xl border border-line bg-background p-6 md:p-8">
              <h2 className="font-display text-2xl font-bold text-secondary">{title}</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{body}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="company-content mx-auto max-w-7xl px-6 py-12 md:px-10 md:py-20">
        <p className="text-xs font-bold tracking-[0.2em] text-[#896100] uppercase">Our approach</p>
        <h2 className="mt-3 font-display text-3xl font-bold text-secondary md:text-4xl">From first conversation to handover</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {APPROACH.map(({ icon: Icon, title, body }, index) => (
            <article key={title} className="rounded-2xl border border-line p-6">
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-primary/20 text-[#113470]"><Icon aria-hidden="true" /></span>
                <span className="text-sm font-bold text-ink-soft">0{index + 1}</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-secondary">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{body}</p>
            </article>
          ))}
        </div>
      </section>
      <CompanyPageCta title="Have a project in mind?">Tell us about your site, your plans and the space you need.</CompanyPageCta>
    </>
  );
}
