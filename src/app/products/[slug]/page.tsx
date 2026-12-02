import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PlusIcon } from "@/components/icons";
import { Price } from "@/components/price";
import { ProductGallery } from "@/components/product-gallery";
import { ProductGrid } from "@/components/product-grid";
import { PurchasePanel } from "@/components/purchase-panel";
import { SectionHeading } from "@/components/section-heading";
import {
  getProduct,
  getProductSlugs,
  getRelatedProducts,
} from "@/db/queries/products";
import { productHref, productStock, type Product } from "@/lib/products";

export async function generateStaticParams() {
  // Cache Components needs at least one param: seed the database before building.
  const slugs = await getProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return {};

  return {
    title: `${product.name} · ${product.detail} | Atelier Store`,
    description: product.description,
    openGraph: { images: [{ url: product.images[0].src, alt: product.images[0].alt }] },
  };
}

type Params = PageProps<"/products/[slug]">["params"];

/**
 * The page itself stays synchronous so its shell (and the skeleton) can be
 * prerendered; everything that depends on `params` streams in below the
 * Suspense boundary. This keeps client navigations into the route instant.
 */
export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  return (
    <main className="flex-1">
      <Suspense fallback={<ProductSkeleton />}>
        <ProductDetail params={params} />
      </Suspense>
    </main>
  );
}

async function ProductDetail({ params }: { params: Params }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();
  const related = await getRelatedProducts(product.slug);

  return (
    <>
      <ProductJsonLd product={product} />

      <div className="container-page py-5 md:py-6">
        <Breadcrumbs product={product} />
      </div>

      <div className="mx-auto max-w-page lg:grid lg:grid-cols-12 lg:gap-x-12 lg:px-gutter xl:gap-x-20">
        <div className="lg:col-span-7">
          <ProductGallery images={product.images} name={product.name} />
        </div>

        {/* Info panel stays in view while the gallery scrolls past. */}
        <div className="px-gutter pt-8 lg:col-span-5 lg:px-0 lg:pt-0">
          <div className="stack gap-8 lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
            <ProductSummary product={product} />
            <PurchasePanel sizes={product.sizes} />
            <ProductAccordion product={product} />
          </div>
        </div>
      </div>

      <section aria-labelledby="related-title" className="container-page pt-section">
        <SectionHeading
          id="related-title"
          title="You may also like"
          link={{ label: `Shop ${product.department.name}`, href: product.department.href }}
        />
        <ProductGrid products={related} />
      </section>
    </>
  );
}

/** Mirrors the final layout so nothing jumps when the product streams in. */
function ProductSkeleton() {
  const bar = "animate-pulse bg-surface";
  return (
    <div aria-busy="true" aria-label="Loading product">
      <div className="container-page py-5 md:py-6">
        <div className={`h-4 w-56 ${bar}`} />
      </div>
      <div className="mx-auto max-w-page lg:grid lg:grid-cols-12 lg:gap-x-12 lg:px-gutter xl:gap-x-20">
        <div className="px-gutter lg:col-span-7 lg:px-0">
          <div className={`aspect-product w-[86%] md:w-[60%] lg:w-full ${bar}`} />
        </div>
        <div className="stack gap-4 px-gutter pt-8 lg:col-span-5 lg:px-0 lg:pt-0">
          <div className={`h-3 w-24 ${bar}`} />
          <div className={`h-10 w-3/4 ${bar}`} />
          <div className={`h-5 w-1/3 ${bar}`} />
          <div className={`mt-6 h-11 w-full ${bar}`} />
          <div className={`h-14 w-full ${bar}`} />
        </div>
      </div>
    </div>
  );
}

function Breadcrumbs({ product }: { product: Product }) {
  const trail = [
    { name: "Home", href: "/" },
    product.department,
    product.category,
  ];

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-caption text-muted">
        {trail.map((crumb) => (
          <li key={crumb.href} className="flex items-center gap-2">
            <Link href={crumb.href} className="link-quiet hover:text-ink">
              {crumb.name}
            </Link>
            <span aria-hidden="true">/</span>
          </li>
        ))}
        <li aria-current="page" className="text-ink">
          {product.name}
        </li>
      </ol>
    </nav>
  );
}

function ProductSummary({ product }: { product: Product }) {
  return (
    <div className="stack gap-3">
      <div className="flex items-center gap-3">
        <Link href={product.category.href} className="eyebrow link-quiet text-muted hover:text-ink">
          {product.category.name}
        </Link>
        {product.badge && (
          <span className="eyebrow border border-ink px-2 py-1">{product.badge}</span>
        )}
      </div>
      <h1 className="text-headline">{product.name}</h1>
      <p className="text-body-lg text-muted">{product.detail}</p>
      <Price
        price={product.price}
        compareAt={product.compareAt}
        className="mt-1 text-body-lg"
      />
      <p className="text-caption text-muted">
        Style <span className="tabular-nums">{product.sku}</span>
      </p>
    </div>
  );
}

function ProductAccordion({ product }: { product: Product }) {
  const sections = [
    {
      title: "Description",
      content: <p>{product.description}</p>,
    },
    {
      title: "Details & care",
      content: (
        <>
          <ul className="list-disc space-y-1 pl-4">
            {product.details.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className="mt-4">{product.care}</p>
        </>
      ),
    },
    {
      title: "Delivery & returns",
      content: (
        <ul className="list-disc space-y-1 pl-4">
          <li>Complimentary express delivery in 2–4 business days</li>
          <li>Orders placed before 2pm ship the same business day</li>
          <li>Free returns within 30 days, with tags attached</li>
          <li>Signature packaging included</li>
        </ul>
      ),
    },
  ];

  return (
    <div className="hairline-t">
      {sections.map((section, index) => (
        // `name` makes the group exclusive: opening one closes the others.
        <details
          key={section.title}
          name="product-info"
          open={index === 0}
          className="group hairline-b"
        >
          <summary className="eyebrow flex cursor-pointer list-none items-center justify-between py-5 [&::-webkit-details-marker]:hidden">
            {section.title}
            <PlusIcon className="transition-transform duration-300 group-open:rotate-45" />
          </summary>
          <div className="pb-6 text-body text-muted">{section.content}</div>
        </details>
      ))}
    </div>
  );
}

function ProductJsonLd({ product }: { product: Product }) {
  const availability = {
    in_stock: "https://schema.org/InStock",
    low_stock: "https://schema.org/LimitedAvailability",
    sold_out: "https://schema.org/OutOfStock",
  }[productStock(product)];

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    description: product.description,
    image: product.images.map((image) => image.src),
    category: `${product.department.name} > ${product.category.name}`,
    color: product.detail,
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "USD",
      availability,
      url: `${appUrl}${productHref(product)}`,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
