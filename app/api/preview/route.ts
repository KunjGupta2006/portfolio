import { NextRequest, NextResponse } from "next/server";

const ALLOWED_HOSTS = new Set([
  "shreekunjfarms.in",
  "www.shreekunjfarms.in",
  "theme-store-ebon.vercel.app",
  "echo-aixf.vercel.app",
  "echo-aixf.onrender.com",
]);

export async function GET(request: NextRequest) {
  const targetUrl = request.nextUrl.searchParams.get("url");
  if (!targetUrl) {
    return NextResponse.json({ error: "Missing url parameter" }, { status: 400 });
  }

  let parsed: URL;
  try {
    parsed = new URL(targetUrl);
  } catch {
    return NextResponse.json({ error: "Invalid URL" }, { status: 400 });
  }

  if (parsed.protocol !== "https:" || !ALLOWED_HOSTS.has(parsed.hostname)) {
    return NextResponse.json({ error: "Host not allowed" }, { status: 403 });
  }

  const resolvedUrl =
    parsed.hostname === "shreekunjfarms.in"
      ? "https://www.shreekunjfarms.in/"
      : targetUrl;

  try {
    const microlinkUrl = `https://api.microlink.io/?url=${encodeURIComponent(
      resolvedUrl
    )}&screenshot=true&meta=true&viewport.width=1280&viewport.height=800`;

    const res = await fetch(microlinkUrl, {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      return NextResponse.json({ error: "Preview fetch failed" }, { status: 502 });
    }

    const json = await res.json();
    const data = json?.data ?? {};

    return NextResponse.json(
      {
        title: data.title ?? null,
        description: data.description ?? null,
        screenshotUrl: data.screenshot?.url ?? null,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
        },
      }
    );
  } catch {
    return NextResponse.json({ error: "Preview unavailable" }, { status: 504 });
  }
}
