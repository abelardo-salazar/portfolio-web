import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

const ALLOWED_TYPES = new Set([
  "project",
  "experience",
  "skills",
  "profile",
  "certification",
]);

export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    console.error("Webhook error: SANITY_REVALIDATE_SECRET is not set.");
    return new Response("Webhook not configured", { status: 500 });
  }

  try {
    const { isValidSignature, body } = await parseBody(req, secret);

    if (!isValidSignature) {
      return new Response("Invalid signature", { status: 401 });
    }

    if (typeof body?._type !== "string" || !ALLOWED_TYPES.has(body._type)) {
      return new Response("Bad Request: invalid _type", { status: 400 });
    }

    revalidateTag(body._type, "max");

    console.log(`✅ Cache revalidated for tag: ${body._type}`);

    return NextResponse.json({
      status: 200,
      revalidated: true,
      now: Date.now(),
      type: body._type,
    });
  } catch (err: unknown) {
    console.error("Webhook error:", err);
    return new Response("Internal server error", { status: 500 });
  }
}
