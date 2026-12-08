import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { LegalBlock, LegalDocumentContent } from "@/content/legal";

type LegalDocumentProps = {
  content: LegalDocumentContent;
  // Documento complementar (Termos ↔ Privacidade).
  crossLink: { label: string; href: string };
};

function LegalBlockView({ block }: { block: LegalBlock }) {
  switch (block.kind) {
    case "paragraph":
      return <p className="m-0 text-base leading-7 text-content-soft">{block.text}</p>;
    case "list":
      return (
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 text-base leading-7 text-content-soft">
              <span aria-hidden="true" className="mt-[11px] size-1.5 flex-none rounded-full bg-brand" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "note":
      return <p className="m-0 rounded-[20px] bg-surface p-5 text-base leading-7">{block.text}</p>;
  }
}

export function LegalDocument({ content, crossLink }: LegalDocumentProps) {
  return (
    <Container className="pt-10 pb-16 md:pt-16 md:pb-[104px]">
      <article className="mx-auto max-w-[760px]">
        <header className="flex flex-col gap-5">
          <Eyebrow>{content.eyebrow}</Eyebrow>
          <SectionHeading as="h1">{content.title}</SectionHeading>
          <p className="m-0 text-sm text-content-soft">Última atualização: {content.lastUpdated}</p>
          {content.intro.map((block, index) => (
            <LegalBlockView key={index} block={block} />
          ))}
        </header>

        <div className="mt-12 flex flex-col gap-12">
          {content.sections.map((section) => (
            <section key={section.id} className="flex flex-col gap-8">
              {section.title && (
                <h2 className="m-0 border-b border-edge pb-3 text-2xl font-bold tracking-[-0.02em]">
                  {section.title}
                </h2>
              )}
              {section.subsections.map((subsection) => (
                <div key={subsection.id} className="flex flex-col gap-3">
                  <h3 className="m-0 text-lg font-semibold">{subsection.heading}</h3>
                  {subsection.blocks.map((block, index) => (
                    <LegalBlockView key={index} block={block} />
                  ))}
                </div>
              ))}
            </section>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-edge pt-6 sm:flex-row sm:justify-between">
          <p className="m-0 text-sm text-content-soft">{content.version}</p>
          <Link href={crossLink.href} className="text-sm font-semibold">
            {crossLink.label}
          </Link>
        </div>
      </article>
    </Container>
  );
}
