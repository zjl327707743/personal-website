import { deliverContactMessage } from "@/lib/content";
import { parseContactSubmission } from "@/lib/validation";

const submissions = new Map<string, number[]>();
const windowMs = 60_000;
const maxRequests = 4;

function getClientKey(request: Request) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "local"
  );
}

function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (submissions.get(key) ?? []).filter((time) => now - time < windowMs);

  if (recent.length >= maxRequests) {
    submissions.set(key, recent);
    return true;
  }

  submissions.set(key, [...recent, now]);
  return false;
}

export async function POST(request: Request) {
  try {
    const key = getClientKey(request);

    if (isRateLimited(key)) {
      return Response.json(
        { error: "Too many messages. Please try again in a minute." },
        { status: 429 },
      );
    }

    const submission = parseContactSubmission(await request.json());
    const result = await deliverContactMessage(submission);

    return Response.json({
      ok: true,
      provider: result.provider,
      message: "Thanks. Your message has been received.",
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to send your message";

    return Response.json({ error: message }, { status: 400 });
  }
}
