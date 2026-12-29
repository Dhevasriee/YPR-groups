import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { getGalleryItems } from "@/lib/data";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildVideoObjectJsonLd,
} from "@/lib/seo";
import type { GalleryItemRecord } from "@/types/database";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: "Gallery | Construction, Temple & Sculpture Media | YPR GROUPS",
  description:
    "View architectural photography, temple construction visuals, hand-carved stone sculpture details, and project videos from YPR GROUPS.",
  path: "/gallery",
});

const DIVISION_SHOWCASE_MEDIA: GalleryItemRecord[] = [
  {
    id: "showcase-1",
    title: "Residential & Commercial Building Works",
    category: "Construction",
    media_type: "image",
    media_url: "/images/services/construction-building.jpg",
    thumbnail_url: "",
    alt_text: "Modern concrete, limestone, and wood residential construction",
    description: "Division reference visual — upload verified project site photos via Admin.",
    project_id: null,
    service_id: null,
    is_published: true,
    display_order: 1,
  },
  {
    id: "showcase-2",
    title: "Traditional Carved Stone Temple Architecture",
    category: "Temples",
    media_type: "image",
    media_url: "/images/services/temple-construction.jpg",
    thumbnail_url: "",
    alt_text: "Traditional carved granite temple gopuram and stone mandapam",
    description: "Division reference visual — upload temple project photos via Admin.",
    project_id: null,
    service_id: null,
    is_published: true,
    display_order: 2,
  },
  {
    id: "showcase-3",
    title: "Hand-Carved Granite Sculptures & Pillars",
    category: "Stone Sculptures",
    media_type: "image",
    media_url: "/images/services/stone-sculptures.jpg",
    thumbnail_url: "",
    alt_text: "Hand-carved dark granite stone pillar and sculpture relief",
    description: "Division reference visual — upload sculpture workshop media via Admin.",
    project_id: null,
    service_id: null,
    is_published: true,
    display_order: 3,
  },
  {
    id: "showcase-4",
    title: "Architectural Blueprints & Material Studio",
    category: "Architecture",
    media_type: "image",
    media_url: "/images/services/architectural-design.jpg",
    thumbnail_url: "",
    alt_text: "Architectural blueprints, timber samples, and scale model",
    description: "Division reference visual — architectural planning and design.",
    project_id: null,
    service_id: null,
    is_published: true,
    display_order: 4,
  },
  {
    id: "showcase-5",
    title: "Planned Residential Real Estate Layouts",
    category: "Real Estate",
    media_type: "image",
    media_url: "/images/services/real-estate.jpg",
    thumbnail_url: "",
    alt_text: "Planned residential villa avenue and property layout",
    description: "Division reference visual — plotted and residential developments.",
    project_id: null,
    service_id: null,
    is_published: true,
    display_order: 5,
  },
  {
    id: "showcase-6",
    title: "Earthmoving & Site Preparation Logistics",
    category: "Earth Movers",
    media_type: "image",
    media_url: "/images/services/earth-movers.jpg",
    thumbnail_url: "",
    alt_text: "Heavy excavator conducting site grading and earthwork",
    description: "Division reference visual — site preparation and material transport.",
    project_id: null,
    service_id: null,
    is_published: true,
    display_order: 6,
  },
];

export default async function GalleryPage() {
  const dbItems = await getGalleryItems();
  const hasDbItems = dbItems.length > 0;
  const items = hasDbItems ? dbItems : DIVISION_SHOWCASE_MEDIA;
  const videoItems = items.filter((i) => i.media_type === "video");

  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Gallery", path: "/gallery" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildBreadcrumbJsonLd(breadcrumbItems)),
        }}
      />
      {videoItems.map((video) => (
        <script
          key={video.id}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildVideoObjectJsonLd(video)),
          }}
        />
      ))}

      <section className="bg-[#FFFFFF] border-b border-[#171717]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <Breadcrumbs items={breadcrumbItems} />
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#806448]">
              Visual Archive
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#171717] mt-2">
              Project &amp; Craftsmanship Gallery
            </h1>
            <p className="text-base text-[#68645E] max-w-2xl mt-4 leading-relaxed">
              Construction progress, sacred temple stone masonry, hand-carved
              sculptures, architectural designs, and project media curated by
              YPR GROUPS.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#FFFFFF] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {!hasDbItems && (
            <div className="bg-[#F5F2EC] border border-[#171717]/12 px-6 py-4 text-xs sm:text-sm text-[#68645E]">
              Displaying division reference visuals. Client-uploaded site photos
              and project videos from the Admin Dashboard will populate this
              gallery automatically.
            </div>
          )}
          <GalleryGrid items={items} />
        </div>
      </section>
    </>
  );
}
