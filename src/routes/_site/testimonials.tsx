import { createFileRoute } from "@tanstack/react-router";
import { TestimonialRails } from "@/components/site/testimonial-rails";
import { EmptyState } from "@/components/site/bits";
import { getTestimonialsPage } from "@/lib/public.functions";
import "@/styles/testimonials.css";

export const Route = createFileRoute("/_site/testimonials")({
  loader: () => getTestimonialsPage(),
  head: () => ({
    meta: [
      { title: "Testimonials · Grandeur Constructions" },
      { name: "description", content: "Client notes published by Grandeur Constructions." },
    ],
  }),
  component: TestimonialsPage,
});

function TestimonialsPage() {
  const { testimonials } = Route.useLoaderData();

  return (
    <section className="testimonials-page">
      <header className="testimonials-heading">
        <p className="testimonials-label">Testimonials</p>
        <h1 className="testimonials-title">
          We love what we do, and
          <span>they love the results.</span>
        </h1>
      </header>
      {testimonials.length ? <TestimonialRails items={testimonials} /> : (
        <EmptyState
          title="No testimonials published"
          body="When a client note is added in the office desk and set to published, it will be listed here."
        />
      )}
    </section>
  );
}
