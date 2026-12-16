export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: readonly FaqItem[];
  accent?: 'web' | 'social' | 'default';
  includeJsonLd?: boolean;
}

export function FaqAccordion({
  items,
  accent = 'default',
  includeJsonLd = true,
}: FaqAccordionProps) {
  const accentColor =
    accent === 'web'
      ? 'text-[#85B5FF] border-[rgba(57,123,255,0.3)]'
      : accent === 'social'
        ? 'text-[#CAB8FF] border-[rgba(156,124,255,0.32)]'
        : 'text-[#6DE3F0] border-[rgba(85,217,232,0.3)]';

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      {includeJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <div className="studio-faq divide-y divide-[rgba(248,250,255,0.11)] border-y border-[rgba(248,250,255,0.11)]">
        {items.map((item) => (
          <details key={item.question} className="group py-1">
            <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-6 py-4 text-left text-base font-medium text-[#F8FAFF] transition-colors hover:text-[#6DE3F0] sm:text-lg">
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm transition-transform duration-200 group-open:rotate-45 ${accentColor}`}
              >
                +
              </span>
            </summary>
            <div className="pb-5 pr-8 text-[0.96rem] leading-relaxed text-[#C5D3EC]">
              <p>{item.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </>
  );
}
