import { createFileRoute } from "@tanstack/react-router";
import { RichText } from "@/components/site/bits";

export const Route = createFileRoute("/_site/terms")({
  head: () => ({
    meta: [
      { title: "Terms and Conditions · Grandeur Constructions" },
      { name: "description", content: "Terms for using the Grandeur Constructions website and submitting enquiries." },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  const text = `Effective date: December 12, 2026.

These Terms and Conditions apply when you access or use the Grandeur Constructions website. By using the website, you agree to these terms. They do not form a construction agreement, professional appointment or offer to provide services.

## Website information
The website shares general information about Grandeur Constructions, its services and selected projects. The information is provided for general guidance and may be changed, corrected or removed without notice. It is not a technical inspection, architectural or engineering design, legal opinion, approval, valuation or professional assessment of a specific property or site.

You are responsible for checking that information is suitable for your circumstances and obtaining advice from appropriately qualified professionals before making project or financial decisions. Service descriptions do not guarantee that a particular service, team, material or project slot will be available.

## Enquiries and consultations
Submitting a form sends a request to the office and may provide a reference number. It does not confirm an appointment, quotation, fee, project acceptance, start date or availability. The office may contact you to clarify the request; sending a form does not require either party to enter into a contract.

Any project scope, specifications, price, taxes, payment terms, approvals, programme, warranties and other commitments must be reviewed and agreed separately in a written contract signed by the relevant parties. Estimates can change when drawings, site conditions, materials, approvals or the agreed scope change. Please refer to the Privacy Policy for details about information submitted through forms.

## Projects and photographs
Photographs used as general illustrations do not imply that Grandeur Constructions designed, owns or built the pictured property unless the relevant project information expressly says so. Project descriptions and testimonials reflect the information published on this website and should not be treated as a guarantee of a particular result.

## Content and intellectual property
Website text, branding, graphics and original materials are protected by applicable intellectual-property laws. You may view and print pages for personal, non-commercial reference. You must not copy, republish, modify, sell or commercially exploit website materials without prior written permission, except where applicable law permits.

## Acceptable use
Use the website lawfully and do not attempt to disrupt its operation, gain unauthorised access, introduce malicious code, scrape information in a way that harms the service, or submit false, unlawful or infringing material. Access may be restricted where needed to protect the website or its users.

## Third-party links
Links to external websites are provided for convenience. Grandeur Constructions does not control or endorse their content, availability, products or privacy practices. You access third-party services at your own discretion and should review their terms.

## Availability and liability
The website is provided for general information and may occasionally be unavailable, incomplete or contain errors. To the extent permitted by applicable law, Grandeur Constructions does not make a warranty that the website will always be uninterrupted, error-free or suitable for a particular purpose.

Nothing in these terms excludes a right or liability that cannot lawfully be excluded. To the extent permitted by law, Grandeur Constructions is not responsible for indirect loss arising from reliance on general website information or temporary inability to access the site. This section does not limit obligations that are agreed in a separate signed project contract.

## Applicable law and updates
These terms are governed by the laws applicable in India. Any dispute will be subject to the jurisdiction of the competent courts in Chennai, Tamil Nadu, subject to applicable law. These terms may be updated as the website changes; the current version and effective date will appear on this page.

## Contact
For questions about these terms, contact Grandeur Constructions through the Contact page using the phone number or email address published there.`;
  return (
    <>
      <header>
        <div className="legal-page-content w-full max-w-none px-5 pt-6 pb-2 md:px-8 md:pt-8 md:pb-3 lg:px-12">
          <h1 className="max-w-3xl font-display text-4xl text-secondary md:text-5xl">Terms and Conditions</h1>
        </div>
      </header>
      <div className="legal-page-content w-full max-w-none px-5 pt-3 pb-7 md:px-8 md:pt-4 md:pb-9 lg:px-12">
        <RichText text={text} className="legal-policy-content" />
      </div>
    </>
  );
}
