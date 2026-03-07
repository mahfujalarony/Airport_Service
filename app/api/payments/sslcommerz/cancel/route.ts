import { NextResponse } from "next/server";
import { getMongoClient } from "@/app/lib/mongodb";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const form = await request.formData();
  const tranId = form.get("tran_id")?.toString() || "";
  const redirectUrl = new URL("/booking/cancel", request.url);

  if (tranId) {
    try {
      const client = await getMongoClient();
      const db = client.db();
      await db.collection("bookings").updateOne(
        { bookingId: tranId },
        {
          $set: {
            status: "cancelled",
            paymentStatus: "CANCELLED",
            updatedAt: new Date(),
          },
        }
      );
    } catch (error) {
      console.error("Failed to update booking payment cancellation", {
        tranId,
        message: error instanceof Error ? error.message : String(error),
      });
    }
  }

  if (tranId) redirectUrl.searchParams.set("tran_id", tranId);

  return NextResponse.redirect(redirectUrl, 303);
}
