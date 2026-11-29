import Link from 'next/link';
import Image from 'next/image';

const cards = [
  {
    href: '/services/commercial/dimensional-signage',
    image: '/images/placeholders/dimensional-signage.svg',
    label: 'Dimensional',
    title: 'Letters, logos & lightboxes',
    body: 'Flat-cut and built-up acrylic/MDF letters, tray signs, and illuminated faces, dry-fit before site.',
    cta: 'Dimensional signage →',
  },
  {
    href: '/services/commercial/installation',
    image: '/images/placeholders/installation.svg',
    label: 'Installation',
    title: 'Gauteng crews & close-out',
    body: 'Interiors, fascias, and fleet windows: landlord coordination and punchlist, not a vanishing contractor.',
    cta: 'Installation services →',
  },
];

export default function SignageInstall() {
  return (
    <section className="section-pad border-t border-line bg-surface">
      <div className="mx-auto max-w-wide">
        <div className="max-w-2xl">
          <p className="section-eyebrow">Signage & site</p>
          <h2 className="mt-3 text-balance">Dimensional presence, fabricated then hung properly.</h2>
          <p className="section-lede">
            Letters, lightboxes, and wayfinding from the CNC cell. Gauteng install crews close the loop with surveys,
            method statements, and photo handover.
          </p>
        </div>

        <div className="section-stack grid auto-rows-fr items-stretch gap-5 lg:grid-cols-2">
          {cards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group flex h-full flex-col border border-line bg-background"
            >
              <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-surface-muted">
                <Image
                  src={card.image}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width:1024px) 100vw, 50vw"
                  unoptimized
                />
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-wide text-accent">{card.label}</p>
                <h3 className="mt-2 text-2xl font-bold text-foreground">{card.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{card.body}</p>
                <span className="mt-5 inline-block text-sm font-semibold text-accent">{card.cta}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
