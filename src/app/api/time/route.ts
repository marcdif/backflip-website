import { connection } from "next/server";

// Returns the server's current time so clients can measure their clock offset.
export async function GET() {
  // Opt out of prerendering: the timestamp must be taken at request time.
  await connection();
  return Response.json(
    { now: Date.now() },
    { headers: { "Cache-Control": "no-store, max-age=0" } },
  );
}
