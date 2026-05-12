import { getProfile } from "@/lib/content";

export async function GET() {
  const profile = await getProfile();
  return Response.json({ profile });
}
