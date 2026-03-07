import { NextResponse } from "next/server";
import { getMongoClient } from "@/app/lib/mongodb";

export const runtime = "nodejs";

export async function GET() {
  try {
    const client = await getMongoClient();
    const db = client.db();
    const bookings = await db
      .collection("bookings")
      .find({})
      .sort({ createdAt: -1 })
      .limit(200)
      .toArray();

    const normalized = bookings.map((booking) => ({
      ...booking,
      id: booking._id?.toString?.() ?? undefined,
    }));

    return NextResponse.json({ bookings: normalized }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to load bookings." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const bookingId = searchParams.get("bookingId");

    if (!bookingId) {
      return NextResponse.json(
        { message: "bookingId is required." },
        { status: 400 }
      );
    }

    const client = await getMongoClient();
    const db = client.db();
    const result = await db
      .collection("bookings")
      .deleteOne({ bookingId });

    if (!result.deletedCount) {
      return NextResponse.json(
        { message: "Booking not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ deleted: true }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to delete booking." },
      { status: 500 }
    );
  }
}
