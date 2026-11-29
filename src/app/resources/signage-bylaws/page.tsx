import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Installation Signage Bylaws: Gauteng',
  description: 'Local regulations, permit requirements, and compliance guidelines for signage installation in Gauteng. Essential information for planning your signage project.',
  alternates: {
    canonical: '/resources/signage-bylaws',
  },
};

export default function SignageBylawsPage() {
  const regulations = [
    {
      category: 'Permit Requirements',
      items: [
        'Temporary signage (under 30 days): Usually exempt, but check local municipality',
        'Permanent signage: Building permit required from local council',
        'Illuminated signage: Additional electrical permit needed',
        'Signage over 2m²: Planning approval required',
        'Heritage areas: Special approval from heritage council',
      ],
    },
    {
      category: 'Size & Placement',
      items: [
        'Maximum height: 6m above ground level (residential), 12m (commercial)',
        'Setback from property line: Minimum 1.5m',
        'No signage within 5m of road intersection',
        'Signage cannot obstruct pedestrian walkways',
        'Building-mounted signage: Must not exceed 25% of building facade',
      ],
    },
    {
      category: 'Content Restrictions',
      items: [
        'No offensive or discriminatory content',
        'Political signage: Special regulations during election periods',
        'Alcohol/tobacco advertising: Restricted near schools and places of worship',
        'Business name must match registered company name',
        'Contact details must be accurate and current',
      ],
    },
    {
      category: 'Safety & Maintenance',
      items: [
        'All signage must be structurally sound and weather-resistant',
        'Regular maintenance required (inspection every 2 years)',
        'Damaged or unsafe signage must be removed immediately',
        'Electrical signage: Annual safety inspection required',
        'Insurance: Public liability insurance recommended',
      ],
    },
    {
      category: 'Municipal Areas',
      items: [
        'City of Johannesburg: Additional height restrictions in CBD',
        'City of Tshwane: Heritage overlay zones require special approval',
        'Ekurhuleni: Stricter regulations for industrial signage',
        'West Rand: Rural zoning has different requirements',
        'Always check with local municipality before installation',
      ],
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
            <p className="text-xs uppercase tracking-[0.4em] text-accent mb-4">Installation Guide</p>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
              <span className="block text-foreground">Signage Bylaws: Gauteng</span>
              <span className="block text-accent">
                Local Regulations & Compliance
              </span>
            </h1>
            <p className="text-lg text-ink-muted max-w-3xl">
              Essential guide to local regulations, permit requirements, and compliance guidelines for signage installation across Gauteng municipalities.
            </p>
          </div>

          <div className="mb-8 rounded-2xl border border-[#FF6B00]/30 bg-[#FF6B00]/5 p-6">
            <p className="text-ink-muted">
              <strong className="text-foreground">Important:</strong> Regulations vary by municipality. Always verify current requirements with your local council before installation. This guide provides general guidelines and should not replace official legal advice.
            </p>
          </div>

          <div className="space-y-6">
            {regulations.map((section) => (
              <div
                key={section.category}
                className="rounded-3xl border border-[var(--line)] bg-surface backdrop-blur-xl p-8"
              >
                <h2 className="text-xl font-bold text-ink mb-6">{section.category}</h2>
                <ul className="space-y-3">
                  {section.items.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-[var(--radius)] bg-accent flex-shrink-0" />
                      <span className="text-ink-muted">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-accent bg-accent-soft p-8 text-center">
            <h3 className="text-2xl font-bold text-ink mb-3">Need Compliance Assistance?</h3>
            <p className="text-ink-muted mb-6">
              Our installation team handles permit applications and ensures all signage meets local regulations. We work with municipalities across Gauteng.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-[var(--radius)] bg-accent px-8 py-4 text-base font-semibold text-ink-inverse "
            >
              Get Compliance Support
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

