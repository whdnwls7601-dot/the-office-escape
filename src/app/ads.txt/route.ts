import { ADSENSE_CLIENT_ID } from "@/lib/constants/ads";

export async function GET() {
  const publisherId = ADSENSE_CLIENT_ID.replace("ca-pub-", "");

  const body = publisherId
    ? `google.com, pub-${publisherId}, DIRECT, f08c47fec0942fa0`
    : "# Add NEXT_PUBLIC_ADSENSE_CLIENT_ID to enable ads.txt";

  return new Response(body, {
    headers: { "Content-Type": "text/plain" },
  });
}
