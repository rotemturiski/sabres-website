import { HomePage } from "@/components/home/home-page";
import { metadataFor } from "@/lib/seo";

// The Hebrew home page. Same composition as the English route - every section
// reads the language from the path - so only the metadata differs.
export const metadata = metadataFor("he");

export default function HomeHe() {
  return <HomePage />;
}
