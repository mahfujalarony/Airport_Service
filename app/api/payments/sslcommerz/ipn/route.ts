import { NextResponse } from "next/server";
import { getMongoClient } from "@/app/lib/mongodb";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const form = await request.formData();
  const tranId = form.get("tran_id")?.toString() || "";
  const status = form.get("status")?.toString() || "";

  if (tranId && status) {
    const normalized = status.toUpperCase();
    const bookingStatus =
      normalized === "VALID" || normalized === "VALIDATED"
        ? "confirmed"
        : normalized === "CANCELLED"
          ? "cancelled"
          : normalized === "FAILED"
            ? "failed"
            : "pending";

    try {
      const client = await getMongoClient();
      const db = client.db();
      await db.collection("bookings").updateOne(
        { bookingId: tranId },
        {
          $set: {
            status: bookingStatus,
            paymentStatus: normalized,
            updatedAt: new Date(),
          },
        }
      );
    } catch (error) {
      console.error("Failed to update booking from IPN", {
        tranId,
        status,
        message: error instanceof Error ? error.message : String(error),
      });
    }
  }

  return NextResponse.json({ received: true });
}
