import Link from "next/link";
import { BagIcon, CloseIcon, MenuIcon, SearchIcon, UserIcon } from "./icons";

const nav = [
  { label: "New In", href: "/new" },
  { label: "Women", href: "/women" },
  { label: "Men", href: "/men" },
  { label: "Bags", href: "/bags" },
  { label: "Jewellery", href: "/jewellery" },
];

const secondary = [
  { label: "The Atelier", href: "/services" },
  { label: "Store locator", href: "/stores" },
  { label: "Client services", href: "/contact" },
];

export function SiteHeader() {
  return (
    <>
      <p className="eyebrow bg-ink px-gutter py-2.5 text-center text-paper">
        Complimentary express delivery and returns
      </p>

      <header className="header-bar">
        {/* Left: drawer trigger on small screens, inline nav on large. */}
        <div className="flex items-center">
          <button
            type="button"
            popoverTarget="site-menu"
            className="btn-icon -ml-3 lg:hidden"
            aria-label="Open menu"
          >
            <MenuIcon />
          </button>
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex gap-7">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="eyebrow link-quiet">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Link
          href="/"
          className="text-[1.375rem] leading-none font-medium tracking-[0.32em] uppercase lg:text-[1.75rem]"
          aria-label="Atelier, home"
        >
          Atelier
        </Link>

        <div className="flex items-center justify-end">
          <Link href="/search" className="btn-icon" aria-label="Search">
            <SearchIcon />
          </Link>
          <Link
            href="/account"
            className="btn-icon hidden sm:inline-grid"
            aria-label="Account"
          >
            <UserIcon />
          </Link>
          <Link href="/bag" className="btn-icon -mr-3" aria-label="Shopping bag">
            <BagIcon />
          </Link>
        </div>
      </header>

      {/* Mobile drawer: native popover gives light-dismiss and Esc for free. */}
      <div
        id="site-menu"
        popover="auto"
        className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-[min(24rem,88vw)] border-0 bg-paper p-0 text-ink backdrop:bg-overlay"
      >
        <div className="flex h-header items-center justify-between px-gutter hairline-b">
          <span className="eyebrow">Menu</span>
          <button
            type="button"
            popoverTarget="site-menu"
            popoverTargetAction="hide"
            className="btn-icon -mr-3"
            aria-label="Close menu"
          >
            <CloseIcon />
          </button>
        </div>
        <nav aria-label="Mobile" className="px-gutter py-6">
          <ul className="stack gap-5">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-title link-quiet">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="stack mt-10 gap-3 pt-6 hairline-t">
            {[{ label: "Account", href: "/account" }, ...secondary].map(
              (item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-body text-muted link-quiet">
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
      </div>
    </>
  );
}
