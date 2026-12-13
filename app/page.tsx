import { HomePage } from "@/components/home/home-page";
import { metadataFor } from "@/lib/seo";

// English lives at the root; Hebrew is the sibling route at /he. The language
// is fixed per route now, so the metadata is a constant instead of something
// derived from a query param at request time.
export const metadata = metadataFor("en");

export default function Home() {
  return <HomePage />;
}
