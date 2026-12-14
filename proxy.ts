import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const accept = request.headers.get("accept") ?? "";
  const response =
    request.nextUrl.pathname === "/" && accept.includes("text/markdown")
      ? NextResponse.rewrite(new URL("/api/markdown", request.url))
      : NextResponse.next();
  response.headers.append("Vary", "Accept");
  return response;
}

export const config = { matcher: ["/"] };
