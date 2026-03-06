import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const form = await request.formData();
  const tranId = form.get("tran_id")?.toString() || "";
  const redirectUrl = new URL("/booking/cancel", request.url);

  if (tranId) redirectUrl.searchParams.set("tran_id", tranId);

  return NextResponse.redirect(redirectUrl, 303);
}
