import { NextRequest, NextResponse } from "next/server";
import { mkdir, appendFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { INTEREST_OPTIONS } from "@/data/site";

const VALID_INTERESTS = new Set<string>(INTEREST_OPTIONS.map((o) => o.value));

const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  );
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  return false;
}

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for");
  const clientIp =
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local";

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many submissions in a short period. Please try again later.",
      },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot trap
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json(
      { ok: false, error: "Submission rejected." },
      { status: 400 }
    );
  }

  const name = cleanString(body.name, 120);
  const email = cleanString(body.email, 180).toLowerCase();
  const organisation = cleanString(body.organisation, 160);
  const interest = cleanString(body.interest, 64);
  const application = cleanString(body.application, 3000);
  const phone = cleanString(body.phone, 40);
  const timeframe = cleanString(body.timeframe, 80);
  const consent = body.consent === true;

  const fieldErrors: Record<string, string> = {};

  if (name.length < 2) {
    fieldErrors.name = "Please enter your name.";
  }
  if (!EMAIL_REGEX.test(email)) {
    fieldErrors.email = "Please enter a valid work email address.";
  }
  if (organisation.length < 2) {
    fieldErrors.organisation = "Please enter your organisation name.";
  }
  if (!VALID_INTERESTS.has(interest)) {
    fieldErrors.interest = "Please select an area of interest.";
  }
  if (application.length < 20) {
    fieldErrors.application =
      "Please provide at least 20 characters describing your application or engineering scope.";
  }
  if (!consent) {
    fieldErrors.consent =
      "Please confirm acknowledgement so we can review and respond to your enquiry.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const record = {
    id: crypto.randomUUID(),
    receivedAt: new Date().toISOString(),
    name,
    email,
    organisation,
    interest,
    application,
    phone: phone || null,
    timeframe: timeframe || null,
    consent,
  };

  try {
    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      if (!upstream.ok) {
        throw new Error(`Enquiry webhook returned ${upstream.status}`);
      }
    } else {
      const baseDir =
        process.env.VERCEL === "1"
          ? path.join(os.tmpdir(), "plantlens-data")
          : path.join(process.cwd(), "data");
      await mkdir(baseDir, { recursive: true });
      await appendFile(
        path.join(baseDir, "enquiries.jsonl"),
        `${JSON.stringify(record)}\n`,
        "utf8"
      );
      if (process.env.VERCEL === "1") {
        console.info("[PLANTLENS_ENQUIRY]", JSON.stringify(record));
      }
    }
  } catch (err) {
    console.error("Failed to persist enquiry:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "We couldn't submit your enquiry. Please try again.",
      },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      id: record.id,
      message: "Your enquiry has been received.",
    },
    { status: 201 }
  );
}
