import { NextResponse } from "next/server";
import { getMongoClient } from "@/app/lib/mongodb";

export const runtime = "nodejs";

async function validatePayment(valId: string) {
  const storeId = process.env.SSLCOMMERZ_STORE_ID;
  const storePass = process.env.SSLCOMMERZ_STORE_PASS;
  const baseUrl = process.env.SSLCOMMERZ_BASE_URL || "https://sandbox.sslcommerz.com";

  if (!storeId || !storePass) return null;

  const url =
    `${baseUrl}/validator/api/validationserverAPI.php` +
    `?val_id=${encodeURIComponent(valId)}` +
    `&store_id=${encodeURIComponent(storeId)}` +
    `&store_passwd=${encodeURIComponent(storePass)}` +
    `&v=1&format=json`;

  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) return null;
  return res.json();
}

export async function POST(request: Request) {
  const form = await request.formData();
  const valId = form.get("val_id")?.toString() || "";
  const tranId = form.get("tran_id")?.toString() || "";
  const amount = form.get("amount")?.toString() || "";

  let status = "SUCCESS";
  if (valId) {
    const validation = await validatePayment(valId);
    status = validation?.status || status;
  }

  if (tranId) {
    const paymentStatus =
      status === "VALID" || status === "VALIDATED" ? "confirmed" : "pending";
    const update: Record<string, unknown> = {
      status: paymentStatus,
      paymentStatus: status,
      paidAt: new Date(),
      updatedAt: new Date(),
    };
    if (amount) {
      update.paidAmount = Number(amount);
    }

    try {
      const client = await getMongoClient();
      const db = client.db();
      await db.collection("bookings").updateOne(
        { bookingId: tranId },
        {
          $set: update,
        }
      );
    } catch (error) {
      console.error("Failed to update booking payment status", {
        tranId,
        status,
        message: error instanceof Error ? error.message : String(error),
      });
    }
  }

  const redirectUrl = new URL("/booking/success", request.url);
  if (tranId) redirectUrl.searchParams.set("tran_id", tranId);
  if (status) redirectUrl.searchParams.set("status", status);

  return NextResponse.redirect(redirectUrl, 303);
}
