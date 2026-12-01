import { NextResponse, type NextRequest } from "next/server";
import { slugs, type RouteKey } from "@/lib/routes";

const srToInternal = new Map<string, string>(
  (Object.keys(slugs) as RouteKey[])
    .filter((k) => k !== "home")
    .map((k) => [slugs[k].sr, slugs[k].en]),
);
const internalToSr = new Map<string, string>(
  [...srToInternal.entries()].map(([sr, internal]) => [internal, sr]),
);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const segments = pathname.split("/").filter(Boolean);

  // English: /en/... maps 1:1 to the internal routes.
  if (segments[0] === "en") return NextResponse.next();

  // Someone typed an internal Serbian URL (/sr/rooms) -> send them to the public one (/sobe).
  if (segments[0] === "sr") {
    const [, first, ...rest] = segments;
    const url = request.nextUrl.clone();
    url.pathname =
      "/" + [first ? (internalToSr.get(first) ?? first) : "", ...rest].filter(Boolean).join("/");
    return NextResponse.redirect(url, 308);
  }

  // Serbian public URL -> internal /sr/<english-slug>/...
  const [first, ...rest] = segments;
  const url = request.nextUrl.clone();
  url.pathname =
    "/sr" + (first ? "/" + [srToInternal.get(first) ?? `__${first}`, ...rest].join("/") : "");
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals, API routes and anything that looks like a file (has a dot).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
