export async function GET() {
  return Response.json({
    ok: true,
    service: "personal-website",
    timestamp: new Date().toISOString(),
  });
}
