import type { LegalDoc } from "@/data/legal";
import { Breadcrumbs } from "./Breadcrumbs";

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <article className="container-page max-w-3xl py-14 md:py-20">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: doc.title }]} />
      <h1 className="mt-8 text-h2 font-medium text-forest">{doc.title}</h1>
      <p className="mt-4 text-lead text-muted-foreground">{doc.description}</p>
      <p className="mt-6 rounded-xl border border-sun bg-sun-soft px-4 py-3 text-sm text-forest-deep">
        Draft — this policy is awaiting final review and approval by the business.
      </p>
      {doc.sections.map((section) => (
        <section key={section.heading} className="mt-10">
          <h2 className="text-h3 font-medium text-forest">{section.heading}</h2>
          {section.body.map((p) => (
            <p key={p} className="mt-4 leading-relaxed text-ink/85">
              {p}
            </p>
          ))}
        </section>
      ))}
    </article>
  );
}
