import { NextResponse, type NextRequest } from "next/server";

// The language is part of the path: /he is Hebrew, everything else English.
// This logic is duplicated from getLangFromPathname in lib/i18n deliberately -
// importing it here would pull the whole site copy into the edge bundle.
const HE_PREFIX = /^\/he(?=\/|$)/;

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // The site used to carry the language in ?lng=. Those URLs are out in the
  // world - shared links, anything Google already indexed - so send them to
  // the path permanently rather than letting two URLs serve the same page.
  // Dropping lng is what stops this from looping.
  if (searchParams.has("lng")) {
    const url = request.nextUrl.clone();
    const wantsHebrew = searchParams.get("lng") === "he";
    url.searchParams.delete("lng");
    const bare = pathname.replace(HE_PREFIX, "") || "/";
    url.pathname = wantsHebrew ? (bare === "/" ? "/he" : `/he${bare}`) : bare;
    return NextResponse.redirect(url, 308);
  }

  // The root layout has no access to the pathname, so the language reaches it
  // as a request header. Without this the server always renders
  // <html lang="en">, and crawlers file the Hebrew page as English content.
  const headers = new Headers(request.headers);
  headers.set("x-lang", HE_PREFIX.test(pathname) ? "he" : "en");

  return NextResponse.next({ request: { headers } });
}

export const config = {
  // Page routes only - skip static assets and files with an extension.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
