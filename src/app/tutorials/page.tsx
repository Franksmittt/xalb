import Link from 'next/link';
import Image from 'next/image';

const tutorials = [
  {
    title: 'Print-Ready File Preparation',
    description: 'Resolution, formats, aspect ratios, and realistic lead times before you send artwork.',
    category: 'Design & production',
    difficulty: 'Beginner',
    readTime: '12 min',
    href: '/tutorials/print-ready-file-preparation',
    image: '/images/fabrication-lab.png',
  },
  {
    title: 'How to Apply Vinyl to Vehicles',
    description: 'Application technique, film quality, and mistakes that shorten wrap life.',
    category: 'Vehicle wrapping',
    difficulty: 'Intermediate',
    readTime: '15 min',
    href: '/tutorials/vinyl-vehicle-application',
    image: '/images/fleet-lineup.png',
  },
  {
    title: 'Cast vs Calendered Vinyl',
    description: 'When to use each film type and why the wrong choice fails outdoors.',
    category: 'Materials',
    difficulty: 'Beginner',
    readTime: '10 min',
    href: '/tutorials/vinyl-types',
    image: '/images/hero-print.png',
  },
  {
    title: 'Signage Installation Best Practices',
    description: 'Surface prep, adhesive choice, and weatherproofing for outdoor installs.',
    category: 'Installation',
    difficulty: 'Advanced',
    readTime: '12 min',
    href: '/tutorials/signage-installation',
    image: '/images/install-team.png',
  },
];

export default function TutorialsPage() {
  return (
    <main className="page-shell bg-background">
      <section className="section-pad border-b border-line bg-surface">
        <div className="mx-auto max-w-wide">
          <p className="section-eyebrow">Guides</p>
          <h1 className="mt-3 text-balance">Tutorials</h1>
          <p className="section-lede">
            Practical notes on file prep, vinyl, and installation from the Alberton production floor.
          </p>
        </div>
      </section>

      <section className="section-pad bg-background">
        <div className="mx-auto max-w-wide">
          <div className="grid auto-rows-fr items-stretch gap-5 sm:grid-cols-2">
            {tutorials.map((tutorial) => (
              <Link
                key={tutorial.href}
                href={tutorial.href}
                className="group flex h-full flex-col border border-line bg-surface"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-surface-muted">
                  <Image
                    src={tutorial.image}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width:768px) 100vw, 50vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-wide text-accent">{tutorial.category}</p>
                  <h2 className="mt-3 text-xl font-bold text-foreground group-hover:text-accent">{tutorial.title}</h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{tutorial.description}</p>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-steel">
                    {tutorial.difficulty} · {tutorial.readTime}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="section-stack flex flex-col justify-between gap-6 border border-line bg-surface p-7 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-balance">Prefer the workshop to do it?</h2>
              <p className="mt-2 text-muted">Same team for print, vinyl, CNC, and Gauteng install.</p>
            </div>
            <Link href="/contact" className="btn-primary self-start">
              Request a quote
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
