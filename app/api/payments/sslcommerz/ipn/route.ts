import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST() {
  // TODO: Persist IPN data to your database for reconciliation.
  return NextResponse.json({ received: true });
}
