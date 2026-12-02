import Image from "next/image";
import Link from "next/link";
import { ProductGrid } from "@/components/product-grid";
import { SectionHeading } from "@/components/section-heading";
import {
  atelierBanner,
  collections,
  hero,
  services,
  stories,
} from "@/lib/catalog";
import { getNewArrivals } from "@/db/queries/products";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Intro />
      <Collections />
      <NewArrivals />
      <Stories />
      <AtelierBanner />
    </main>
  );
}

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative">
      <div className="media-hero w-full md:max-h-[calc(100svh-var(--header-height))]">
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          preload
          sizes="100vw"
          className="object-[60%_30%]"
        />
        {/* Scrim keeps overlaid type legible on any photograph. */}
        <div className="absolute inset-0 bg-linear-to-t from-black/55 via-black/10 to-transparent" />
      </div>

      <div className="absolute inset-x-0 bottom-0 pb-10 text-paper md:pb-16">
        <div className="container-page">
          <div className="stack max-w-[44rem] gap-5">
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1 id="hero-title" className="text-display">
              {hero.title}
            </h1>
            <p className="max-w-sm text-body-lg text-paper/85">{hero.body}</p>
            <div className="cluster mt-2">
              <Link href={hero.cta.href} className="btn btn-inverse">
                {hero.cta.label}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="container-prose section text-center">
      <p className="eyebrow text-muted">Since the first stitch</p>
      <p className="mt-6 text-title font-normal">
        Every Atelier piece begins at a cutting table, not a trend report.
        Materials are chosen to age well, and each garment is finished by hand.
      </p>
    </section>
  );
}

function Collections() {
  return (
    <section aria-labelledby="collections-title" className="container-page">
      <SectionHeading id="collections-title" title="Shop by category" />
      <ul className="grid grid-cols-2 gap-x-grid gap-y-8 lg:grid-cols-4">
        {collections.map((collection) => (
          <li key={collection.slug}>
            <Link href={collection.href} className="group block">
              <div className="media-editorial media-zoom">
                <Image
                  src={collection.image.src}
                  alt={collection.image.alt}
                  fill
                  sizes="(min-width: 64rem) 25vw, 50vw"
                />
              </div>
              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="text-title">{collection.name}</span>
                <span className="eyebrow hidden text-muted transition-colors group-hover:text-ink sm:inline">
                  Shop now
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

async function NewArrivals() {
  const newArrivals = await getNewArrivals();

  return (
    <section aria-labelledby="arrivals-title" className="container-page section">
      <SectionHeading
        id="arrivals-title"
        title="New arrivals"
        link={{ label: "View all", href: "/new" }}
      />
      <ProductGrid products={newArrivals} />
    </section>
  );
}

function Stories() {
  return (
    <div className="stack gap-section pb-section">
      {stories.map((story, index) => (
        <section
          key={story.title}
          aria-labelledby={`story-${index}`}
          className="grid-split items-center"
        >
          <div
            className={`media-editorial md:aspect-auto md:min-h-[min(52rem,90svh)] md:self-stretch ${
              index % 2 === 1 ? "md:order-last" : ""
            }`}
          >
            <Image
              src={story.image.src}
              alt={story.image.alt}
              fill
              sizes="(min-width: 48rem) 50vw, 100vw"
            />
          </div>
          <div className="stack mx-auto max-w-md gap-5 px-gutter py-6 text-center md:py-0">
            <p className="eyebrow text-muted">{story.eyebrow}</p>
            <h2 id={`story-${index}`} className="text-headline">
              {story.title}
            </h2>
            <p className="text-body-lg text-muted">{story.body}</p>
            <div className="mt-3 flex justify-center">
              <Link href={story.cta.href} className="btn btn-secondary">
                {story.cta.label}
              </Link>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

function AtelierBanner() {
  return (
    <section aria-labelledby="atelier-title">
      <div className="relative">
        <div className="media-hero w-full md:max-h-[44rem]">
          <Image
            src={atelierBanner.image.src}
            alt={atelierBanner.image.alt}
            fill
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="absolute inset-0 grid place-items-center px-gutter text-center text-paper">
          <div className="stack max-w-xl items-center gap-5">
            <p className="eyebrow">{atelierBanner.eyebrow}</p>
            <h2 id="atelier-title" className="text-headline">
              {atelierBanner.title}
            </h2>
            <p className="text-body-lg text-paper/85">{atelierBanner.body}</p>
            <Link
              href={atelierBanner.cta.href}
              className="btn btn-inverse mt-2"
            >
              {atelierBanner.cta.label}
            </Link>
          </div>
        </div>
      </div>

      <ul className="container-page grid gap-10 pt-section md:grid-cols-3 md:gap-8">
        {services.map((service) => (
          <li key={service.title} className="stack gap-3 pt-6 hairline-t">
            <h3 className="eyebrow">{service.title}</h3>
            <p className="text-body text-muted">{service.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
