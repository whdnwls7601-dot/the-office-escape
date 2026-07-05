import { getAdsTxtContent } from "@/lib/constants/ads";

export async function GET() {
  const body = getAdsTxtContent();

  if (!body) {
    return new Response("ads.txt not configured", { status: 404 });
  }

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
