import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/site/forms";
import { MapEmbed } from "@/components/site/map-embed";
import { COMPANY } from "@/lib/company";
import { phoneDigits, track } from "@/lib/format";
import { getGoogleMapsSearchUrl } from "@/lib/maps";
import { getChrome } from "@/lib/public.functions";

export const Route = createFileRoute("/_site/contact")({
  loader: () => getChrome(),
  head: () => ({
    meta: [
      { title: "Contact · Grandeur Constructions" },
      {
        name: "description",
        content: "Contact Grandeur Constructions in Perambur, Chennai, or send a project enquiry.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactHero() {
  return (
    <section className="contact-hero" aria-label="Contact">
      <img src="/media/hero-home.jpg" alt="" className="contact-hero-image" />
      <div className="contact-hero-shade" />
      <h1>Contact</h1>
    </section>
  );
}

function ContactPage() {
  const { settings } = Route.useLoaderData();
  const directionsUrl = getGoogleMapsSearchUrl(settings.address);
  return (
    <>
      <ContactHero />
      <section className="contact-enquiry-section" aria-label="Visit us and send an enquiry">
        <div className="contact-enquiry-inner">
          <div className="contact-details-panel">
            <p className="contact-section-kicker">Visit us</p>
            <div className="contact-details-info-list">
              <div>
                <h3>Address</h3>
                <p className="flex items-start gap-3">
                  <MapPin className="mt-1 size-6 shrink-0 text-primary" aria-hidden="true" />
                  <span className="min-w-0 break-words">{settings.address}</span>
                </p>
              </div>
              <div>
                <h3>Phone</h3>
                <a
                  className="flex items-center gap-3 font-normal text-ink-soft"
                  href={`tel:${phoneDigits(COMPANY.phone)}`}
                  onClick={() => track("phone_click", { location: "contact" })}
                >
                  <Phone className="size-6 shrink-0 text-primary" aria-hidden="true" />
                  <span className="min-w-0 break-words">{COMPANY.phone}</span>
                </a>
              </div>
              <div>
                <h3>Email</h3>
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
              </div>
              <a className="contact-directions-link" href={directionsUrl} target="_blank" rel="noreferrer">
                <MapPin className="size-5 shrink-0" aria-hidden="true" />
                Get directions
              </a>
            </div>
          </div>
          <div className="contact-form-shell">
            <EnquiryForm />
          </div>
        </div>
      </section>
      <section className="contact-map-stage" aria-label="Map showing our Chennai office">
        <MapEmbed
          address={settings.address}
          className="contact-map-panel"
          title={`Map showing Grandeur Constructions at ${settings.address}`}
        />
      </section>
    </>
  );
}
