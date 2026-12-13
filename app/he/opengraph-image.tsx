// The link-preview card is language-neutral by design (see the root
// opengraph-image), but a metadata image file is not inherited by a nested
// route segment: without this, /he shipped no og:image at all and a shared
// Hebrew link previewed as a bare text card. Same image, served for /he.
export { default, alt, size, contentType } from "../opengraph-image";
