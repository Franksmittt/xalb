import Link from 'next/link';

const resources = [
  {
    title: 'Material Guide',
    description: 'Vinyl types, substrates, and finishes for outdoor durability and indoor applications.',
    category: 'Production',
    href: '/resources/material-guide',
  },
  {
    title: 'Print-Ready Checklist',
    description: 'File preparation standards, colour profiles, and resolution requirements.',
    category: 'Design',
    href: '/resources/print-ready-checklist',
  },
  {
    title: 'Signage Bylaws: Gauteng',
    description: 'Local regulations, permit requirements, and compliance guidelines for installs.',
    category: 'Installation',
    href: '/resources/signage-bylaws',
  },
  {
    title: 'Vehicle Branding Laws',
    description: 'South African regulations for wraps, fleet numbering, and mobile advertising.',
    category: 'Fleet',
    href: '/resources/vehicle-branding-laws',
  },
  {
    title: 'UV Protection Ratings',
    description: 'Material durability and fade-resistance data for outdoor signage.',
    category: 'Production',
    href: '/resources/uv-protection',
  },
  {
    title: 'Installation Timeline Calculator',
    description: 'Estimate timelines from scope, material availability, and site access.',
    category: 'Planning',
    href: '/resources/timeline-calculator',
  },
];

export default function ResourcesPage() {
  return (
    <main className="page-shell bg-background">
      <section className="section-pad border-b border-line bg-surface">
        <div className="mx-auto max-w-wide">
          <p className="section-eyebrow">Knowledge base</p>
          <h1 className="mt-3 text-balance">Resources</h1>
          <p className="section-lede">
            Guides, checklists, and technical notes to help you plan, specify, and deploy the next project.
          </p>
        </div>
      </section>

      <section className="section-pad bg-background">
        <div className="mx-auto max-w-wide">
          <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map((resource) => (
              <Link
                key={resource.href}
                href={resource.href}
                className="group flex h-full flex-col border border-line bg-surface p-6 transition-colors hover:border-accent sm:p-7"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-accent">{resource.category}</p>
                <h2 className="mt-3 text-xl font-bold text-foreground group-hover:text-accent">{resource.title}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{resource.description}</p>
                <span className="mt-5 text-sm font-semibold text-accent">Open resource →</span>
              </Link>
            ))}
          </div>

          <div className="section-stack flex flex-col justify-between gap-6 border border-line bg-surface p-7 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-balance">Need a production answer?</h2>
              <p className="mt-2 text-muted">Talk to the Alberton team about materials, timelines, and install.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/tutorials" className="btn-secondary">
                View tutorials
              </Link>
              <Link href="/contact" className="btn-primary">
                Request a quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
