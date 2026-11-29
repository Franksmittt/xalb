import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Production Material Guide',
  description: 'Complete guide to vinyl types, substrates, and finishes for outdoor durability and indoor applications. Learn about cast vinyl, calendered vinyl, PVC rigid, aluminum composite, and more.',
  alternates: {
    canonical: '/resources/material-guide',
  },
};

export default function MaterialGuidePage() {
  const materials = [
    {
      name: 'Cast Vinyl',
      description: 'Premium-grade vinyl with superior conformability and long-term durability.',
      durability: '7-10 years outdoor',
      applications: ['Vehicle wraps', 'Building facades', 'Long-term signage'],
      advantages: ['Excellent conformability', 'UV resistant', 'Weatherproof', 'Removable without residue'],
    },
    {
      name: 'Calendered Vinyl',
      description: 'Cost-effective option for flat surfaces and short to medium-term applications.',
      durability: '3-5 years outdoor',
      applications: ['Flat signage', 'Indoor displays', 'Short-term campaigns'],
      advantages: ['Budget-friendly', 'Good print quality', 'Easy application', 'Wide color range'],
    },
    {
      name: 'PVC Rigid',
      description: 'Durable rigid substrate for permanent signage and displays.',
      durability: '10+ years outdoor',
      applications: ['Permanent signage', 'Point of sale displays', 'Exhibition stands'],
      advantages: ['Rigid structure', 'Weather resistant', 'Fire retardant options', 'Custom thickness'],
    },
    {
      name: 'Acrylic',
      description: 'Premium material for high-end signage with exceptional clarity and durability.',
      durability: '15+ years outdoor',
      applications: ['Premium signage', 'Light boxes', 'Corporate identity'],
      advantages: ['Crystal clear', 'UV stable', 'Scratch resistant', 'Professional finish'],
    },
    {
      name: 'Aluminum Composite',
      description: 'Lightweight yet strong material for large format and architectural signage.',
      durability: '20+ years outdoor',
      applications: ['Architectural signage', 'Large format displays', 'Building facades'],
      advantages: ['Lightweight', 'Weatherproof', 'Non-corrosive', 'Easy fabrication'],
    },
    {
      name: 'Fabric',
      description: 'Versatile material for banners, backdrops, and tension fabric displays.',
      durability: '2-5 years outdoor',
      applications: ['Banners', 'Event displays', 'Tension fabric systems'],
      advantages: ['Lightweight', 'Washable', 'Wrinkle-resistant', 'Quick installation'],
    },
  ];

  return (
    <main className="page-shell">

      <section className="section-pad">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12">
            <Link href="/resources" className="inline-flex items-center text-sm text-accent hover:text-accent mb-6 transition-colors">
              ← Back to Resources
            </Link>
            <p className="text-xs uppercase tracking-[0.4em] text-accent mb-4">Production Guide</p>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
              <span className="block text-foreground">Material Guide</span>
              <span className="block text-accent">
                Substrates & Finishes
              </span>
            </h1>
            <p className="text-lg text-ink-muted max-w-3xl">
              Complete reference for vinyl types, substrates, and finishes. Choose the right material for outdoor durability, indoor applications, and budget requirements.
            </p>
          </div>

          <div className="space-y-8">
            {materials.map((material) => (
              <div
                key={material.name}
                className="rounded-3xl border border-[var(--line)] bg-surface backdrop-blur-xl p-8 hover:border-white/20 transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-ink mb-2">{material.name}</h2>
                    <p className="text-ink-muted mb-3">{material.description}</p>
                    <span className="inline-block px-3 py-1 text-sm font-semibold rounded-[var(--radius)] bg-accent/10 text-accent">
                      {material.durability}
                    </span>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6 mt-6">
                  <div>
                    <h3 className="text-sm font-semibold text-ink-muted mb-3 uppercase tracking-wide">Applications</h3>
                    <ul className="space-y-2">
                      {material.applications.map((app) => (
                        <li key={app} className="flex items-start gap-2 text-ink-muted">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-[var(--radius)] bg-accent" />
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-ink-muted mb-3 uppercase tracking-wide">Advantages</h3>
                    <ul className="space-y-2">
                      {material.advantages.map((adv) => (
                        <li key={adv} className="flex items-start gap-2 text-ink-muted">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-[var(--radius)] bg-[#FF1744]" />
                          <span>{adv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-accent bg-accent-soft p-8 text-center">
            <h3 className="text-2xl font-bold text-ink mb-3">Need Material Recommendations?</h3>
            <p className="text-ink-muted mb-6">
              Our production team can help you select the perfect substrate for your project&apos;s requirements, budget, and timeline.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-[var(--radius)] bg-accent px-8 py-4 text-base font-semibold text-ink-inverse "
            >
              Consult Our Team
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

