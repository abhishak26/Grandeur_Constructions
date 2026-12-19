import { createFileRoute } from "@tanstack/react-router";
import { RichText } from "@/components/site/bits";
import { COMPANY } from "@/lib/company";
import { getChrome } from "@/lib/public.functions";

export const Route = createFileRoute("/_site/privacy")({
  loader: () => getChrome(),
  head: () => ({
    meta: [
      { title: "Privacy Policy · Grandeur Constructions" },
      { name: "description", content: "How Grandeur Constructions collects and uses website enquiry details." },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  const { settings } = Route.useLoaderData();
  const text = `Effective date: December 12, 2026.

This Privacy Policy explains how Grandeur Constructions handles information submitted through this website. It applies to visitors who browse the site, send an enquiry, or request a consultation. Please read it together with the Terms and Conditions.

## Information you provide
The enquiry form may collect your name, email address, phone number, project type, project location, optional budget, project description and preferred contact method. The consultation form may collect your name, email address, phone number, project type, optional location, preferred timing, message and preferred contact method. A reference number is created for a submission so the office can identify and respond to it.

Please provide information that is accurate and relevant to your request. Do not send passwords, payment-card information, government identity numbers, health details or other sensitive information through a general enquiry form.

## How information is used
The office uses enquiry details to review your request, contact you using the method you selected, discuss the project and maintain a record of the conversation. Providing information through a form is voluntary, but the office may be unable to respond if the contact details or project information needed to understand your request are missing.

The information submitted through the website is available to the website administrator and relevant office personnel who handle enquiries. Grandeur Constructions does not sell enquiry information.

## Storage and retention
Enquiry information is stored in the website's administrative system. It is kept for as long as it is reasonably needed to respond to the enquiry, manage the resulting business relationship and maintain appropriate records. A request to delete information can be made using the contact details below; some information may need to be retained where there is an operational or legal reason to do so.

The office takes reasonable steps to protect information from unauthorised access or misuse. No method of online transmission or electronic storage can be guaranteed to be completely secure, so please avoid sending information that is not necessary for your enquiry.

## Analytics and external services
If a Google Analytics measurement ID is configured in the website settings, the site may send usage events such as page activity, form submissions, phone clicks and WhatsApp clicks to Google Analytics. Google Analytics may use cookies or similar technologies to provide its service. You can manage cookies through your browser settings; disabling them may affect how some websites work.

Selecting a WhatsApp link opens WhatsApp. Any information you share there is handled by WhatsApp under its own terms and privacy policy. The site may also link to other external services; Grandeur Constructions does not control their privacy practices.

## Disclosure
Information may be disclosed when required to comply with law, respond to a lawful request, protect the rights or safety of the office or others, or support the operation of the website. It is not otherwise sold or shared for another organisation's independent marketing.

## Your choices
You may contact the office to ask what enquiry information you provided, request a correction, or request deletion. The office may need to confirm the request relates to you before making a change. Contact details currently published on this website: ${[COMPANY.phone, settings.email].filter(Boolean).join(", ")}.

This website is intended for people seeking information about construction services and is not directed to children. Please do not submit a child's personal information through a form.

## Policy updates
This policy may be updated when website practices or requirements change. The latest version will be published on this page with its effective date.`;
  return (
    <>
      <header>
        <div className="legal-page-content w-full max-w-none px-5 pt-6 pb-2 md:px-8 md:pt-8 md:pb-3 lg:px-12">
          <h1 className="max-w-3xl font-display text-4xl text-secondary md:text-5xl">Privacy Policy</h1>
        </div>
      </header>
      <div className="legal-page-content w-full max-w-none px-5 pt-3 pb-7 md:px-8 md:pt-4 md:pb-9 lg:px-12">
        <RichText text={text} className="legal-policy-content" />
      </div>
    </>
  );
}
