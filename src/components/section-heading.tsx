import Link from "next/link";
import { ArrowRightIcon } from "./icons";

export function SectionHeading({
  id,
  title,
  link,
}: {
  id: string;
  title: string;
  link?: { label: string; href: string };
}) {
  return (
    <div className="mb-8 flex items-end justify-between gap-6 md:mb-12">
      <h2 id={id} className="text-headline">
        {title}
      </h2>
      {link && (
        <Link
          href={link.href}
          className="eyebrow link inline-flex shrink-0 items-center gap-2"
        >
          {link.label}
          <ArrowRightIcon />
        </Link>
      )}
    </div>
  );
}
