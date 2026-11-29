import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Design Print-Ready Checklist',
  description: 'File preparation standards, color profiles, and resolution requirements for flawless production runs. Ensure your artwork is print-ready before submission.',
  alternates: {
    canonical: '/resources/print-ready-checklist',
  },
};

export default function PrintReadyChecklistPage() {
  const checklist = [
    {
      category: 'File Format',
      items: [
        { requirement: 'Vector files: AI, EPS, PDF (outlined fonts)', status: 'critical' },
        { requirement: 'Raster files: TIFF, PSD (300 DPI minimum)', status: 'critical' },
        { requirement: 'CMYK color mode (not RGB)', status: 'critical' },
        { requirement: 'No embedded RGB profiles', status: 'important' },
      ],
    },
    {
      category: 'Resolution & Size',
      items: [
        { requirement: '300 DPI for print at final size', status: 'critical' },
        { requirement: '150 DPI minimum for large format (viewed from distance)', status: 'important' },
        { requirement: 'Actual dimensions specified in file', status: 'critical' },
        { requirement: 'Bleed: 3mm minimum on all sides', status: 'critical' },
      ],
    },
    {
      category: 'Color & Profiles',
      items: [
        { requirement: 'ICC profile: ISO Coated v2 or FOGRA39', status: 'important' },
        { requirement: 'Spot colors converted to CMYK or specified as Pantone', status: 'important' },
        { requirement: 'No pure black (use rich black: C60 M40 Y40 K100)', status: 'important' },
        { requirement: 'Color proof provided for approval', status: 'recommended' },
      ],
    },
    {
      category: 'Typography',
      items: [
        { requirement: 'All fonts outlined or embedded', status: 'critical' },
        { requirement: 'Minimum font size: 6pt for body text', status: 'important' },
        { requirement: 'No system fonts (use licensed fonts)', status: 'important' },
        { requirement: 'Text converted to paths for large format', status: 'recommended' },
      ],
    },
    {
      category: 'Images & Graphics',
      items: [
        { requirement: 'All images linked (not embedded) or embedded at full resolution', status: 'critical' },
        { requirement: 'No low-resolution images upscaled', status: 'critical' },
        { requirement: 'Transparent backgrounds: PNG or EPS with transparency', status: 'important' },
        { requirement: 'Image compression: None or Lossless', status: 'important' },
      ],
    },
    {
      category: 'Final Checks',
      items: [
        { requirement: 'Spell check completed', status: 'critical' },
        { requirement: 'All text proofread and approved', status: 'critical' },
        { requirement: 'Bleed and trim marks included', status: 'critical' },
        { requirement: 'File named clearly (e.g., "ClientName_Poster_Final.pdf")', status: 'recommended' },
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
            <p className="text-xs uppercase tracking-[0.4em] text-accent mb-4">Design Guide</p>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
              <span className="block text-foreground">Print-Ready Checklist</span>
              <span className="block text-accent">
                File Preparation Standards
              </span>
            </h1>
            <p className="text-lg text-ink-muted max-w-3xl">
              Follow this checklist to ensure your files are production-ready. Meeting these standards guarantees flawless print runs and avoids costly reprints.
            </p>
          </div>

          <div className="space-y-6">
            {checklist.map((section) => (
              <div
                key={section.category}
                className="rounded-3xl border border-[var(--line)] bg-surface backdrop-blur-xl p-8"
              >
                <h2 className="text-xl font-bold text-ink mb-6">{section.category}</h2>
                <div className="space-y-3">
                  {section.items.map((item, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className={`mt-1 flex-shrink-0 h-5 w-5 rounded-[var(--radius)] flex items-center justify-center ${
                        item.status === 'critical' ? 'bg-[#FF1744]/20 border border-[#FF1744]' :
                        item.status === 'important' ? 'bg-[#FF6B00]/20 border border-[#FF6B00]' :
                        'bg-accent/20 border border-accent'
                      }`}>
                        <span className={`text-xs ${
                          item.status === 'critical' ? 'text-[#FF1744]' :
                          item.status === 'important' ? 'text-[#FF6B00]' :
                          'text-accent'
                        }`}>✓</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-ink-muted">{item.requirement}</p>
                        <span className={`inline-block mt-1 px-2 py-0.5 text-xs rounded ${
                          item.status === 'critical' ? 'bg-[#FF1744]/10 text-[#FF1744]' :
                          item.status === 'important' ? 'bg-[#FF6B00]/10 text-[#FF6B00]' :
                          'bg-accent/10 text-accent'
                        }`}>
                          {item.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-accent bg-accent-soft p-8 text-center">
            <h3 className="text-2xl font-bold text-ink mb-3">Need File Preparation Help?</h3>
            <p className="text-ink-muted mb-6">
              Our design team can review your files before production or help prepare them to our standards.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-[var(--radius)] bg-accent px-8 py-4 text-base font-semibold text-ink-inverse "
            >
              Request File Review
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

