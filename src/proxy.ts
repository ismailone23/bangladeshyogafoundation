import { NextResponse, type NextRequest } from "next/server";

// English keeps the bare URLs (/courses) and is served from app/[lang] as /en/courses; Bangla lives at /bn/...
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname === "/bn" || pathname.startsWith("/bn/")) return;
  const url = req.nextUrl.clone();
  // /en/... would duplicate the bare English URLs, so send it to the canonical one
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }
  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // skip API routes, Next internals and any file with an extension (images, robots.txt, sitemap.xml, icon)
  matcher: ["/((?!api/|_next/|.*\\..*).*)"],
};
