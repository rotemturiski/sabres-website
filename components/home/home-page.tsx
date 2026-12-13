import { Hero } from "@/components/home/hero";
import { About } from "@/components/home/about";
import { Program } from "@/components/home/program";
import { Audience } from "@/components/home/audience";
import { Alumni } from "@/components/home/alumni";
import { Press } from "@/components/home/press";
import { FAQ } from "@/components/home/faq";
import { OurStory } from "@/components/home/our-story";
import { Contact } from "@/components/home/contact";
import { cn } from "@/lib/utils";

/**
 * One stripe of the page.
 *
 * The space between sections used to be a flex gap on the parent, which left
 * plain page background in the gaps - tint a section and it would float with
 * untinted space above and below it. Each band now carries half that gap as
 * its own padding, so two neighbours still add up to the old distance and the
 * tints meet edge to edge.
 *
 * The tint is translucent on purpose: two large radial gradients sit behind
 * the page (app/layout.tsx), and an opaque band would paint over them.
 */
function Band({
  tint,
  children,
}: {
  tint?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("py-[88px] md:py-[110px]", tint && "bg-[rgba(253,171,61,0.05)]")}>
      {children}
    </div>
  );
}

/**
 * The page itself, shared by both language routes - / (English) and /he.
 *
 * It takes no language prop: every section reads the language from the path
 * through useLang(), so the two routes differ only in their metadata.
 */
export function HomePage() {
  return (
    <>
      {/* Keep `tint` alternating when adding or reordering a section. Contact
          stays untinted so it meets the footer's own tint without stacking two. */}
      <div className="flex flex-col">
        {/* The hero sits on the page background, where the gradient reads
            strongest, and carries the half-gap the first band expects. */}
        <div className="pb-[88px] md:pb-[110px]">
          <Hero />
        </div>
        <Band tint>
          <About />
        </Band>
        {/* <Themes /> */}
        <Band>
          <Program />
        </Band>
        <Band tint>
          <Alumni />
        </Band>
        <Band>
          <Press />
        </Band>
        <Band tint>
          <OurStory />
        </Band>
        <Band>
          <Audience />
        </Band>
        <Band tint>
          <FAQ />
        </Band>
        {/* Contact is last, so it is the mirror of the hero: a top half-gap and
            no bottom one. The footer supplies the break below it, and the
            section already carries its own bottom padding. */}
        <div className="pt-[88px] md:pt-[110px]">
          <Contact />
        </div>
      </div>
    </>
  );
}
