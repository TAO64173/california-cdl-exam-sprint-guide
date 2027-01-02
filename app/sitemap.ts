import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const resources = [
    "/resources/cdl-written-test",
    "/resources/cdl-written-test/tailgating-question",
    "/resources/cdl-study-guide",
    "/resources/cdl-pre-trip",
    "/resources/cdl-pre-trip/how-to-memorize",
    "/resources/cdl-air-brakes/how-to-pass",
    "/resources/cdl-air-brakes/psi",
    "/resources/cdl-air-brakes/cut-out-pressure",
    "/resources/cdl-air-brakes/cut-in-pressure",
    "/resources/cdl-air-brakes/low-air-warning",
    "/resources/cdl-air-brakes/leak-rate",
    "/resources/cdl-combination-vehicles/how-to-pass",
    "/resources/cdl-general-knowledge/how-to-pass",
    "/resources/cdl-written-test/how-to-pass",
    "/resources/cdl-air-brakes/spring-brakes",
    "/resources/cdl-general-knowledge/warning-triangles",
    "/resources/cdl-general-knowledge/cargo-tie-downs",
    "/resources/cdl-combination-vehicles/rearward-amplification",
    "/resources/cdl-general-knowledge/railroad-crossing",
    "/resources/cdl-air-brakes/abs",
    "/resources/cdl-general-knowledge/stopping-distance",
    "/resources/cdl-combination-vehicles/right-turn",
    "/resources/cdl-general-knowledge/downgrade-braking",
    "/resources/cdl-general-knowledge/skid-control",
    "/resources/cdl-general-knowledge/tire-blowout",
    "/resources/cdl-general-knowledge/night-driving-fog",
    "/resources/cdl-general-knowledge/winter-driving",
  ];

  return [
    {
      url: `${site.url}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${site.url}/preview`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${site.url}/faq`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...resources.map((path) => ({
      url: `${site.url}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];
}
