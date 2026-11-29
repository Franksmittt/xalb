import Link from 'next/link';
import Image from 'next/image';
import StructuredData from '@/components/StructuredData';
import { CatalogService, catalogMap, servicePath } from '@/data/catalog';

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://xsphere.co.za';

export default function ServiceDetail({ service }: { service: CatalogService }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.summary,
    provider: { '@id': `${baseUrl}/#organization` },
    areaServed: 'Alberton, Alrode, Germiston, East Rand, Johannesburg South',
    serviceType: service.title,
  };

  const isPlaceholder = service.heroImage.includes('/placeholders/');

  return (
    <main className="page-shell bg-background">
      <StructuredData data={jsonLd} />

      <section className="section-pad border-b border-line bg-surface">
        <div className="mx-auto grid max-w-wide gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-10">
          <div className="flex flex-col">
            <p className="section-eyebrow">
              {service.silo === 'commercial' ? 'Commercial manufacturing' : 'Retail & walk-in'}
            </p>
            <h1 className="mt-3 text-balance">{service.title}</h1>
            <p className="section-lede">{service.tagline}</p>
            <p className="mt-4 max-w-xl text-muted">{service.summary}</p>
            <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-steel">
              <span>{service.leadTime}</span>
              <span aria-hidden>·</span>
              <span>{service.capacity}</span>
              <span aria-hidden>·</span>
              <span>{service.qa}</span>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn-primary">
                Request a quote
              </Link>
              <Link href="/services" className="btn-secondary">
                All services
              </Link>
            </div>
          </div>
          <div className="relative min-h-[16rem] overflow-hidden border border-line bg-surface-muted">
            <Image
              src={service.heroImage}
              alt=""
              fill
              priority
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 50vw"
              unoptimized={isPlaceholder}
            />
          </div>
        </div>
      </section>

      <section className="section-pad border-b border-line bg-background">
        <div className="mx-auto grid max-w-wide gap-6 sm:grid-cols-3">
          {service.highlights.map((h) => (
            <div key={h.label} className="border-l-2 border-accent pl-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">{h.label}</p>
              <p className="mt-2 text-2xl font-bold text-foreground">{h.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad border-b border-line bg-surface">
        <div className="mx-auto grid max-w-wide gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-balance">In-house manufacturing infrastructure</h2>
            <ul className="mt-5 space-y-3 text-muted">
              {service.bullets.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {b}
                </li>
              ))}
            </ul>
            {service.materials.length > 0 && (
              <div className="mt-8">
                <p className="section-eyebrow">Materials</p>
                <p className="mt-3 text-sm text-muted">{service.materials.join(' · ')}</p>
              </div>
            )}
          </div>
          <div>
            <h2 className="text-balance">What we produce</h2>
            <ul className="mt-5 space-y-3 text-muted">
              {service.offerings.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-pad border-b border-line bg-background">
        <div className="mx-auto grid max-w-wide gap-10 lg:grid-cols-2">
          <div className="border border-line bg-surface p-6 sm:p-7">
            <p className="section-eyebrow">The challenge</p>
            <p className="mt-4 text-base leading-relaxed text-muted">{service.problem}</p>
          </div>
          <div className="border border-line bg-surface p-6 sm:p-7">
            <p className="section-eyebrow">The Xsphere solution</p>
            <p className="mt-4 text-base leading-relaxed text-muted">{service.solution}</p>
          </div>
        </div>
      </section>

      <section className="section-pad border-b border-line bg-surface">
        <div className="mx-auto max-w-wide">
          <h2 className="text-balance">Questions procurement actually asks</h2>
          <dl className="section-stack space-y-0 border border-line bg-background">
            {service.faqs.map((faq, i) => (
              <div
                key={faq.question}
                className={`px-5 py-5 sm:px-6 ${i !== service.faqs.length - 1 ? 'border-b border-line' : ''}`}
              >
                <dt className="font-semibold text-foreground">{faq.question}</dt>
                <dd className="mt-2 text-muted">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {service.related.length > 0 && (
        <section className="section-pad border-b border-line bg-background">
          <div className="mx-auto max-w-wide">
            <p className="section-eyebrow">Related</p>
            <div className="section-stack grid items-stretch gap-5 sm:grid-cols-3">
              {service.related.map((slug) => {
                const rel = catalogMap[slug];
                if (!rel) return null;
                return (
                  <Link
                    key={slug}
                    href={servicePath(rel)}
                    className="flex h-full flex-col border border-line bg-surface p-5 transition-colors hover:border-accent sm:p-6"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">{rel.silo}</p>
                    <h3 className="mt-2 text-lg font-bold text-foreground">{rel.navLabel}</h3>
                    <p className="mt-2 flex-1 text-sm text-muted">{rel.tagline}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="section-pad bg-surface">
        <div className="mx-auto flex max-w-wide flex-col gap-6 border border-line bg-background p-7 sm:p-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-balance">Submit files or walk in with the idea</h2>
            <p className="mt-2 text-muted">Alberton production floor · {service.leadTime}</p>
          </div>
          <Link href="/contact" className="btn-primary self-start">
            Request a quote
          </Link>
        </div>
      </section>
    </main>
  );
}
