import Link from "next/link";
import { NewsletterForm } from "./newsletter-form";

const columns = [
  {
    title: "Client services",
    links: [
      { label: "Contact us", href: "/contact" },
      { label: "Shipping", href: "/help/shipping" },
      { label: "Returns", href: "/help/returns" },
      { label: "FAQ", href: "/help" },
    ],
  },
  {
    title: "The house",
    links: [
      { label: "Our story", href: "/about" },
      { label: "The Atelier", href: "/services" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/legal/privacy" },
      { label: "Terms of sale", href: "/legal/terms" },
      { label: "Cookie settings", href: "/legal/cookies" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-section hairline-t">
      <div className="container-page grid gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="stack gap-5 lg:col-span-5">
          <h2 className="eyebrow">Newsletter</h2>
          <p className="max-w-md text-body text-muted">
            New collections, private appointments and stories from the workshop,
            a few times a season.
          </p>
          <NewsletterForm />
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="eyebrow mb-5">{column.title}</h2>
              <ul className="stack gap-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-body text-muted link-quiet hover:text-ink">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="container-page flex flex-col gap-3 py-6 text-caption text-muted hairline-t sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; 2026 Atelier. Sample storefront.</p>
        <p>United States &middot; English &middot; USD</p>
      </div>
    </footer>
  );
}
