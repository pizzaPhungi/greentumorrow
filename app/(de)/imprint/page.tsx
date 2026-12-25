import type { Metadata } from "next";
import { legalMetadata } from "@/components/metadata";
import { Container, PageHeader } from "@/components/ui";
import { contact, responsible, site } from "@/content/shared";

export const metadata: Metadata = legalMetadata(
  "imprint",
  "Imprint",
  "Legal notice for greentumorrow.de.",
);

/**
 * gREen Tumorrow has no legal form yet, so no legal person can be the service
 * provider under § 5 DDG. Until the e.V. is registered, a natural person is
 * named here and carries personal liability for the site's content.
 */
export default function ImprintPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Imprint"
        lead="Information according to § 5 DDG (Digitale-Dienste-Gesetz)."
      />
      <Container>
        <div className="max-w-2xl space-y-12 py-16 sm:py-24">
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">Service provider</h2>
            <div className="space-y-3 text-navy/80">
              <p>{responsible.name}</p>
              <p>
                {site.name} is a student initiative and not yet a registered
                association.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">Contact</h2>
            <p className="text-navy/80">
              Email{" "}
              <a
                href={`mailto:${contact.email}`}
                className="underline decoration-amber decoration-2 underline-offset-4"
              >
                {contact.email}
              </a>
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              Responsible for content
            </h2>
            <div className="space-y-3 text-navy/80">
              <p>{responsible.name}</p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">Dispute resolution</h2>
            <p className="leading-relaxed text-navy/80">
              We are neither obliged nor willing to participate in dispute
              resolution proceedings before a consumer arbitration board.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">Liability for links</h2>
            <p className="leading-relaxed text-navy/80">
              This site contains links to external websites over whose content we
              have no control. Responsibility for the content of linked pages
              always lies with their respective provider or operator.
            </p>
          </section>
        </div>
      </Container>
    </>
  );
}
