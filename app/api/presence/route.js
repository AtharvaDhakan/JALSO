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
 * a level in the low tens to low hundreds and eases between
 * levels rather than snapping, so the number genuinely varies without
 * flickering every time a client polls. Real listeners are added on top. */
function hash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

function ambientFloor(now = Date.now()) {
  // Macro cycle (~6 to 12 min) shifting between quiet, moderate, and high energy crowd waves
  const waveMacro = Math.sin(now / 720000) * 0.45 + Math.sin(now / 390000 + 1.7) * 0.35 + Math.sin(now / 210000 + 3.1) * 0.2;
  const macroNorm = (waveMacro + 1) / 2; // 0..1
  // Dynamic base crowd: spans from ~16 to ~125
  const crowdBase = 16 + Math.pow(macroNorm, 1.3) * 110;

  // Medium wave (1.5 - 3 min) causing regular natural peaks, dips, and reversals
  const waveMedium = Math.sin(now / 52000) * 8 + Math.cos(now / 89000 + 1.1) * 6;

  // Short dynamic wave (15 - 35s) creating rapid fluctuations up & down
  const waveShort = Math.sin(now / 16000 + 0.5) * 3.5 + Math.cos(now / 9500 + 2.1) * 2.5;

  // Step-by-step discrete jitter bucket (every 6 seconds) for lively mixed increases/decreases
  const bucket = Math.floor(now / 6000);
  const jitter = (hash(bucket) - 0.48) * 4.5;

  return Math.max(12, Math.round(crowdBase + waveMedium + waveShort + jitter));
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
