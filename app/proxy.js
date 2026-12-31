import { NextResponse } from "next/server";
const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function proxy(request) {
  const pathname = request.nextUrl.pathname;

  const isListingDetails = /^\/listings\/[^/]+\/?$/.test(pathname);

  if (!isListingDetails) {
    return NextResponse.next();
  }

  try {
    const response = await fetch(`${API_URL}/api/auth/get-session`, {
      method: "GET",
      headers: {
        cookie: request.headers.get("cookie") || "",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    const session = await response.json();

    if (!session || !session.user) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    const role = session.user.role;

    if (role !== "buyer") {
      if (role === "seller") {
        return NextResponse.redirect(
          new URL("/dashboard/seller", request.url)
        );
      }

      if (role === "admin") {
        return NextResponse.redirect(
          new URL("/dashboard/admin", request.url)
        );
      }

      return NextResponse.redirect(
        new URL("/unauthorized", request.url)
      );
    }

    return NextResponse.next();
  } catch (error) {
    console.error("Proxy authentication error:", error);

    return NextResponse.redirect(new URL("/login", request.url));
  }
}

export const config = {
  matcher: ["/listings/:path*", "/"],
};
