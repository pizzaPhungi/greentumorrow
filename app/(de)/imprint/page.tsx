import type { Metadata } from "next";
import { legalMetadata } from "@/components/metadata";
import { Container, PageHeader } from "@/components/ui";
import { contact, site } from "@/content/shared";

export const metadata: Metadata = legalMetadata(
  "imprint",
  "Imprint",
  "Legal notice for greentumorrow.de.",
);

/**
 * The provider named here is the initiative, not a private person. It has no
 * legal form yet and is not a registered association.
 */
export default function ImprintPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Imprint"
        lead="Who runs this website and how to reach us."
      />
      <Container>
        <div className="max-w-2xl space-y-12 py-16 sm:py-24">
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">Service provider</h2>
            <div className="space-y-3 text-navy/80">
              <p>
                {site.name}
                {contact.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <p>
                We are a student initiative at TUM and not yet a registered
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
