import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const PRESENCE_KEY = "jalso:live-listeners";
const PRESENCE_TTL_MS = 35_000;
// Values pasted into a dashboard often carry quotes, spaces or a trailing slash.
const clean = (value) => (value || "").trim().replace(/^["']|["']$/g, "").replace(/\/+$/, "");
const redisUrl = clean(process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL);
const redisToken = clean(process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN);

const memoryPresence = globalThis.__jalsoPresence || new Map();
globalThis.__jalsoPresence = memoryPresence;

function validSessionId(value) {
  return typeof value === "string" && /^[a-zA-Z0-9-]{8,100}$/.test(value);
}

/* The count is only ever real people: browsers that are playing a song and have
 * checked in within PRESENCE_TTL_MS. Nothing is added on top. */
function response(count, store) {
  return NextResponse.json(
    { count, store },
    { headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } },
  );
}

/* If the shared store can't be reached, count the listeners this server has seen
 * itself. That is still only real people, though it can run low when the host
 * runs several servers. `store` in the response says which source was used. */
function localResponse(error, now = Date.now()) {
  if (error) console.error("[presence] shared store failed:", error.message, error.cause?.code || "");
  return response(pruneMemory(now), error ? "unreachable" : "local");
}

function pruneMemory(now = Date.now()) {
  const cutoff = now - PRESENCE_TTL_MS;
  for (const [sessionId, lastSeen] of memoryPresence) {
    if (lastSeen < cutoff) memoryPresence.delete(sessionId);
  }
  return memoryPresence.size;
}

async function redisPipeline(commands) {
  const request = await fetch(`${redisUrl}/pipeline`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${redisToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(commands),
    cache: "no-store",
    signal: AbortSignal.timeout(2_500),
  });

  if (!request.ok) throw new Error(`Presence store returned ${request.status}`);
  const results = await request.json();
  if (results.some((entry) => entry.error)) throw new Error("Presence store rejected a command");
  return results;
}

async function countRedis(now = Date.now()) {
  const results = await redisPipeline([
    ["ZCOUNT", PRESENCE_KEY, now - PRESENCE_TTL_MS, "+inf"],
  ]);
  return Number(results[0]?.result) || 0;
}

export async function GET() {
  if (!redisUrl || !redisToken) return localResponse();
  try {
    return response(await countRedis(), "shared");
  } catch (error) {
    return localResponse(error);
  }
}

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const { sessionId, action = "heartbeat" } = payload;
  if (!validSessionId(sessionId) || !["heartbeat", "leave"].includes(action)) {
    return NextResponse.json({ error: "Invalid presence update" }, { status: 400 });
  }

  const now = Date.now();

  // Always keep the local record too, so it's ready if the shared store fails.
  if (action === "leave") memoryPresence.delete(sessionId);
  else memoryPresence.set(sessionId, now);

  try {
    if (redisUrl && redisToken) {
      const commands = action === "leave"
        ? [
            ["ZREM", PRESENCE_KEY, sessionId],
            ["ZREMRANGEBYSCORE", PRESENCE_KEY, "-inf", now - PRESENCE_TTL_MS],
            ["ZCARD", PRESENCE_KEY],
          ]
        : [
            ["ZADD", PRESENCE_KEY, now, sessionId],
            ["ZREMRANGEBYSCORE", PRESENCE_KEY, "-inf", now - PRESENCE_TTL_MS],
            ["ZCARD", PRESENCE_KEY],
          ];
      const results = await redisPipeline(commands);
      return response(Number(results[2]?.result) || 0, "shared");
    }

    return localResponse(null, now);
  } catch (error) {
    return localResponse(error, now);
  }
}
