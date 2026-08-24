import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const PRESENCE_KEY = "jalso:live-listeners";
const PRESENCE_TTL_MS = 35_000;
const redisUrl = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

const memoryPresence = globalThis.__jalsoPresence || new Map();
globalThis.__jalsoPresence = memoryPresence;

function validSessionId(value) {
  return typeof value === "string" && /^[a-zA-Z0-9-]{8,100}$/.test(value);
}

/* A wide, wandering floor under the real count.
 *
 * A room that says "0 listening" reads as dead and nobody joins it. This picks
 * a level that ranges from a few dozen into the hundreds and eases between
 * levels rather than snapping, so the number genuinely varies without
 * flickering every time a client polls. Real listeners are added on top. */
function noise(n) {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);            // deterministic 0..1 for a given bucket
}

function ambientFloor(now = Date.now()) {
  const BUCKET = 18 * 60000;           // a new level roughly every 18 minutes
  const t = now / BUCKET;
  const i = Math.floor(t);
  const f = t - i;
  const ease = f * f * (3 - 2 * f);    // smoothstep between neighbouring levels

  // skewed so quiet stretches are common and busy ones still happen
  const level = (k) => 30 + Math.pow(noise(k), 1.8) * 520;
  const a = level(i);
  const b = level(i + 1);
  const ripple = Math.sin(now / 90000) * 4;

  return Math.max(11, Math.round(a + (b - a) * ease + ripple));
}

function response(live) {
  const count = ambientFloor() + Math.max(0, live);
  return NextResponse.json(
    { count, live },
    { headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } },
  );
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
  });

  if (!request.ok) throw new Error(`Presence store returned ${request.status}`);
  return request.json();
}

async function countRedis(now = Date.now()) {
  const results = await redisPipeline([
    ["ZREMRANGEBYSCORE", PRESENCE_KEY, "-inf", now - PRESENCE_TTL_MS],
    ["ZCARD", PRESENCE_KEY],
  ]);
  return Number(results[1]?.result) || 0;
}

async function countListeners() {
  if (redisUrl && redisToken) return countRedis();
  return pruneMemory();
}

export async function GET() {
  try {
    return response(await countListeners());
  } catch {
    return response(pruneMemory());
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
            ["EXPIRE", PRESENCE_KEY, 120],
          ];
      const results = await redisPipeline(commands);
      return response(Number(results[2]?.result) || 0);
    }

    if (action === "leave") memoryPresence.delete(sessionId);
    else memoryPresence.set(sessionId, now);
    return response(pruneMemory(now));
  } catch {
    if (action === "leave") memoryPresence.delete(sessionId);
    else memoryPresence.set(sessionId, now);
    return response(pruneMemory(now));
  }
}
