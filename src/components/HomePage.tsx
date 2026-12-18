import { Motion } from "@/components/motion/Motion";
import { ContactStrip } from "@/components/sections/ContactStrip";
import { Hero } from "@/components/sections/Hero";
import {
  HomeAbout,
  HomeProcess,
  HomeServices,
} from "@/components/sections/HomeSections";
import { Reviews } from "@/components/sections/Reviews";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Stage } from "@/components/stage/Stage";
import { StoryPanels } from "@/components/stage/StoryPanels";
import { pageJsonLd } from "@/lib/jsonld";
import type { Locale } from "@/lib/site";

/**
 * The home page for one language: hero, the scroll story (how a crown is
 * made), the four services, the lab in short, how we work, testimonials and
 * the closing contact band.
 *
 * Stage wrapper (DESIGN.md "Stage structure"): the hero comes first in the
 * DOM so the h1 is read first; CSS `order` puts the stage visually first so
 * the hero's negative margin lays it over the stage.
 */
export function HomePage({ locale }: { locale: Locale }) {
  return (
    <>
      <SiteHeader locale={locale} page="home" />
      <main id="main" data-page-content>
        <div id="top" className="stage-wrap" data-section="stage" data-stage-wrap>
          <Hero locale={locale} />
          <Stage locale={locale} />
          <div className="stage-spacer" data-stage-spacer aria-hidden="true" />
          <StoryPanels locale={locale} />
        </div>
        <HomeServices locale={locale} />
        <HomeAbout locale={locale} />
        <HomeProcess locale={locale} />
        <Reviews locale={locale} tone="enamel" />
        <ContactStrip locale={locale} />
      </main>
      <SiteFooter locale={locale} page="home" />
      {/* After all content, so it starts once the whole page has hydrated. */}
      <Motion />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: pageJsonLd(locale, "home") }}
      />
    </>
  );
}
