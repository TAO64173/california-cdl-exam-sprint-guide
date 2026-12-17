import type { ReactNode } from "react";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumb, { type Crumb } from "@/components/resources/Breadcrumb";
import { airBrakeSource } from "@/content/resources/air-brakes";
import { site } from "@/lib/site";

// Shared wrapper for SEO resource pages: Article structured data, breadcrumb,
// H1, last-updated, and a standard source/disclaimer note.
//
// `path` is opt-in: pages that pass it get Article url/mainEntityOfPage and a
// BreadcrumbList schema derived from `crumbs`. Hub pages that already emit
// their own BreadcrumbList simply omit it, so no page ends up with two.
// `dateModified` is opt-in for the same reason — only pass the real date the
// page content changed.
export default function ResourcePage({
  title,
  description,
  crumbs,
  path,
  dateModified,
  lastUpdatedLabel,
  children,
}: {
  title: string;
  description: string;
  crumbs: Crumb[];
  path?: string;
  dateModified?: string;
  lastUpdatedLabel?: string;
  children: ReactNode;
}) {
  const pageUrl = path ? `${site.url}${path}` : undefined;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    ...(pageUrl
      ? { url: pageUrl, mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl } }
      : {}),
    datePublished: "2026-09-07",
    dateModified: dateModified ?? "2026-09-07",
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  };

  const breadcrumbSchema = pageUrl
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map((crumb, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: crumb.label,
          item: crumb.href ? `${site.url}${crumb.href}` : pageUrl,
        })),
      }
    : null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd data={articleSchema} />
      {breadcrumbSchema ? <JsonLd data={breadcrumbSchema} /> : null}
      <Breadcrumb items={crumbs} />
      <h1 className="font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
        {title}
      </h1>
      <p className="mt-3 text-sm text-ink-muted">
        Last updated: {lastUpdatedLabel ?? airBrakeSource.lastUpdated}
      </p>
      <div className="mt-8 space-y-8">{children}</div>
      <p className="mt-8 rounded-sm border border-line bg-paper p-4 text-xs leading-relaxed text-ink-muted">
        {airBrakeSource.note}
      </p>
    </div>
  );
}
