import { NextRequest, NextResponse } from "next/server";
import { getUrl } from "./lib/get-url";
import { auth } from "./lib/auth";
import { headers } from "next/headers";

export default async function proxy(request: NextRequest) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const token = request.cookies.get(process.env.SESSION_COOKIE_NAME!);

  const pathname = request.nextUrl.pathname;

  if (pathname === "/auth" && token) {
    const redirectUrl = getUrl("/app");
    console.log(`Redirecionando para: ${redirectUrl}`);
    return NextResponse.redirect(new URL(getUrl("/app")));
  }

  if (pathname.includes("/app") && !token && !session) {
    const redirectUrl = getUrl("/auth");
    console.log(`Redirecionando para: ${redirectUrl}`);
    return NextResponse.redirect(new URL(getUrl("/auth")));
  }
}

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
