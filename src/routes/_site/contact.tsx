import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/site/forms";
import { PageIntro } from "@/components/site/bits";
import { MapEmbed } from "@/components/site/map-embed";
import { COMPANY } from "@/lib/company";
import { phoneDigits, track } from "@/lib/format";
import { getGoogleMapsSearchUrl } from "@/lib/maps";
import { getChrome } from "@/lib/public.functions";

export const Route = createFileRoute("/_site/contact")({
  loader: () => getChrome(),
  head: () => ({
    meta: [
      { title: "Contact Us · Grandeur Constructions" },
      {
        name: "description",
        content: "Contact Grandeur Constructions in Perambur, Chennai, or send a project enquiry.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { settings } = Route.useLoaderData();
  const directionsUrl = getGoogleMapsSearchUrl(settings.address);
  return (
    <>
      <PageIntro
        kicker="Contact"
        title="Tell us about the building."
        lede="The form saves an enquiry for the studio. It does not confirm a visit or a price."
      />
      <div className="contact-page-layout">
        <div className="contact-form-wrap">
          <div className="contact-form-shell">
            <EnquiryForm />
          </div>
        </div>
        <section className="contact-map-stage" aria-labelledby="contact-studio-heading">
          <div className="contact-details-panel">
            <h2 id="contact-studio-heading" className="font-display text-2xl text-secondary">Studio</h2>
            <div className="contact-details-info-list">
              <p className="flex items-start gap-3">
                <MapPin className="mt-1 size-6 shrink-0 text-primary" aria-hidden="true" />
                <span className="min-w-0 break-words">{settings.address}</span>
              </p>
              <a
                className="flex items-center gap-3 font-normal text-ink-soft"
                href={`tel:${phoneDigits(COMPANY.phone)}`}
                onClick={() => track("phone_click", { location: "contact" })}
              >
                <Phone className="size-6 shrink-0 text-primary" aria-hidden="true" />
                <span className="min-w-0 break-words">{COMPANY.phone}</span>
              </a>
              {settings.email ? (
                <a className="flex items-center gap-3 font-normal text-ink-soft" href={`mailto:${settings.email}`}>
                  <Mail className="size-6 shrink-0 text-primary" aria-hidden="true" />
                  <span className="min-w-0 break-words">{settings.email}</span>
                </a>
              ) : (
                <p className="flex items-center gap-3">
                  <Mail className="size-6 shrink-0 text-primary" aria-hidden="true" />
                  <span className="min-w-0 break-words">Email address not published yet.</span>
                </p>
              )}
              <a
                className="inline-flex items-center gap-2 pt-1 font-normal text-ink-soft underline"
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
              >
                <MapPin className="size-5 shrink-0 text-primary" aria-hidden="true" />
                Open map
              </a>
            </div>
          </div>
          <MapEmbed
            address={settings.address}
            className="contact-map-panel"
            title={`Map showing Grandeur Constructions at ${settings.address}`}
          />
        </section>
      </div>
    </>
  );
}
