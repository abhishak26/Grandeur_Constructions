import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export function CompanyPageHero({
  label,
  title,
  description,
  image,
}: {
  label: string;
  title: string;
  description: string;
  image: string;
}) {
  return (
    <section className="company-page-hero relative isolate flex min-h-[19rem] items-end overflow-hidden bg-secondary text-white md:min-h-[25rem]">
      <img src={image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101b2d]/90 via-[#101b2d]/65 to-[#101b2d]/20" />
      <div className="company-hero-content mx-auto w-full max-w-7xl px-6 py-10 md:px-10 md:py-16">
        <p className="mb-3 text-xs font-bold tracking-[0.2em] text-primary uppercase">{label}</p>
        <h1 className="max-w-3xl font-display text-4xl font-bold md:text-6xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 md:text-lg">{description}</p>
      </div>
    </section>
  );
}

export function CompanyPageCta({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="bg-[#113470] text-white">
      <div className="company-content mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-6 py-10 md:flex-row md:items-center md:px-10 md:py-14">
        <div>
          <h2 className="font-display text-2xl font-bold md:text-3xl">{title}</h2>
          <p className="mt-2 max-w-xl text-white/85">{children}</p>
        </div>
        <Link to="/contact" className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-primary px-6 font-bold text-secondary hover:bg-primary-hover">
          Get a Quote <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
