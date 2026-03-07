import { NextResponse } from "next/server";
import { getMongoClient } from "@/app/lib/mongodb";

const PLANS = {
  silver: { name: "Silver", priceUsd: "4.99", priceBdt: 500 },
  gold: { name: "Gold", priceUsd: "8.99", priceBdt: 1000 },
  platinum: { name: "Platinum", priceUsd: "12.99", priceBdt: 1500 },
};

type PlanKey = keyof typeof PLANS;

function normalizePhone(input: string) {
  const digits = input.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("880") && digits.length === 13) {
    return `0${digits.slice(3)}`;
  }
  if (digits.startsWith("1") && digits.length === 10) {
    return `0${digits}`;
  }
  return digits;
}

function buildPhoneVariants(input: string) {
  const raw = input.trim();
  const digits = input.replace(/\D/g, "");
  const normalized = normalizePhone(input);
  const variants = new Set<string>();
  if (raw) variants.add(raw);
  if (digits) variants.add(digits);
  if (normalized) variants.add(normalized);
  if (normalized.startsWith("0") && normalized.length === 11) {
    variants.add(`+880${normalized.slice(1)}`);
    variants.add(`880${normalized.slice(1)}`);
  }
  return Array.from(variants);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const planId = String(body?.planId || "").toLowerCase() as PlanKey;
    const plan = PLANS[planId];
    if (!plan) {
      return NextResponse.json({ message: "Invalid plan." }, { status: 400 });
    }

    const bookingId =
      body?.bookingId ||
      `BK-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

    const booking = {
      bookingId,
      planId,
      planName: plan.name,
      planPriceUsd: plan.priceUsd,
      planPriceBdt: plan.priceBdt,
      pickup: String(body?.pickup || ""),
      dropoff: String(body?.dropoff || ""),
      date: String(body?.date || ""),
      time: String(body?.time || ""),
      passengers: String(body?.passengers || "1"),
      luggage: String(body?.luggage || "1"),
      bagWeight: body?.bagWeight ? String(body?.bagWeight) : null,
      flight: body?.flight ? String(body?.flight) : null,
      name: String(body?.name || ""),
      phone: String(body?.phone || ""),
      phoneNormalized: normalizePhone(String(body?.phone || "")),
      email: body?.email ? String(body?.email) : null,
      notes: body?.notes ? String(body?.notes) : null,
      estimatedFare: plan.priceBdt,
      paymentMethod: String(body?.paymentMethod || "sslcommerz"),
      status: String(body?.status || "pending"),
      createdAt: new Date(),
    };

    const client = await getMongoClient();
    const db = client.db();
    const result = await db.collection("bookings").insertOne(booking);

    return NextResponse.json(
      { booking: { ...booking, id: result.insertedId.toString() } },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to create booking." },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const bookingId = searchParams.get("bookingId");
    const phone = searchParams.get("phone");

    if (!bookingId && !phone) {
      return NextResponse.json(
        { message: "bookingId or phone is required." },
        { status: 400 }
      );
    }

    const client = await getMongoClient();
    const db = client.db();

    let booking = null;
    if (bookingId) {
      booking = await db.collection("bookings").findOne({ bookingId });
    } else if (phone) {
      const variants = buildPhoneVariants(phone);
      booking = await db
        .collection("bookings")
        .find({
          $or: [{ phone: { $in: variants } }, { phoneNormalized: { $in: variants } }],
        })
        .sort({ createdAt: -1 })
        .limit(1)
        .next();
    }

    if (!booking) {
      return NextResponse.json(
        { message: "Booking not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { booking: { ...booking, id: booking._id.toString() } },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch booking." },
      { status: 500 }
    );
  }
}
