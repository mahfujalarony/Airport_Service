import { NextResponse } from "next/server";

export const runtime = "nodejs";

type InitRequest = {
  amount: number;
  booking: {
    bookingId?: string;
    pickup?: string;
    dropoff?: string;
    name?: string;
    phone?: string;
    email?: string;
  };
};

function buildRedirectUrl(base: string, path: string) {
  return new URL(path, base).toString();
}

function getBaseUrl(request: Request) {
  const origin = request.headers.get("origin");
  if (origin) return origin;

  const proto = request.headers.get("x-forwarded-proto") || "http";
  const host =
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host");

  if (host) {
    return `${proto}://${host}`;
  }

  return process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
}

export async function POST(request: Request) {
  const storeId = process.env.SSLCOMMERZ_STORE_ID;
  const storePass = process.env.SSLCOMMERZ_STORE_PASS;
  const baseUrl = process.env.SSLCOMMERZ_BASE_URL || "https://sandbox.sslcommerz.com";
  const siteUrl = getBaseUrl(request);

  if (!storeId || !storePass) {
    return NextResponse.json(
      { message: "Missing SSLCOMMERZ_STORE_ID or SSLCOMMERZ_STORE_PASS." },
      { status: 500 }
    );
  }

  let body: InitRequest;
  try {
    body = (await request.json()) as InitRequest;
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  const amount = Number(body.amount || 0);
  if (!Number.isFinite(amount) || amount <= 0) {
    return NextResponse.json(
      { message: "Invalid payment amount." },
      { status: 400 }
    );
  }

  const tranId =
    body.booking?.bookingId ||
    `TXN-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  const payload = new URLSearchParams({
    store_id: storeId,
    store_passwd: storePass,
    total_amount: amount.toFixed(2),
    currency: "BDT",
    tran_id: tranId,
    success_url: buildRedirectUrl(siteUrl, "/api/payments/sslcommerz/success"),
    fail_url: buildRedirectUrl(siteUrl, "/api/payments/sslcommerz/fail"),
    cancel_url: buildRedirectUrl(siteUrl, "/api/payments/sslcommerz/cancel"),
    ipn_url: buildRedirectUrl(siteUrl, "/api/payments/sslcommerz/ipn"),
    product_name: "Airport Service Booking",
    product_category: "service",
    product_profile: "service",
    shipping_method: "NO",
    num_of_item: "1",
    cus_name: body.booking?.name || "Guest",
    cus_email: body.booking?.email || "guest@example.com",
    cus_phone: body.booking?.phone || "00000000000",
    cus_add1: body.booking?.pickup || "N/A",
    cus_city: "Dhaka",
    cus_postcode: "0000",
    cus_country: "Bangladesh",
    ship_name: "N/A",
    ship_add1: body.booking?.dropoff || "N/A",
    ship_city: "Dhaka",
    ship_postcode: "0000",
    ship_country: "Bangladesh",
  });

  const safeStoreId =
    storeId && storeId.length > 6
      ? `${storeId.slice(0, 3)}***${storeId.slice(-3)}`
      : storeId || "missing";

  try {
    const response = await fetch(`${baseUrl}/gwprocess/v4/api.php`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: payload.toString(),
      cache: "no-store",
    });

    const rawText = await response.text();
    let data: any = null;
    try {
      data = JSON.parse(rawText);
    } catch {
      data = { raw: rawText };
    }

    const gatewayUrl =
      data?.GatewayPageURL || data?.redirectGatewayURL || data?.redirectGatewayUrl;

    if (!response.ok || !gatewayUrl) {
      console.error("SSLCommerz init failed", {
        status: response.status,
        baseUrl,
        storeId: safeStoreId,
        bodyPreview: payload.toString().slice(0, 200),
        response: data,
      });
      return NextResponse.json(
        { message: data?.failedreason || "Gateway init failed.", data },
        { status: 502 }
      );
    }

    console.info("SSLCommerz init success", {
      status: response.status,
      baseUrl,
      storeId: safeStoreId,
      sessionkey: data?.sessionkey ? "present" : "missing",
    });

    return NextResponse.json({ url: gatewayUrl, sessionkey: data.sessionkey });
  } catch (error) {
    console.error("SSLCommerz init error", {
      baseUrl,
      storeId: safeStoreId,
      message: error instanceof Error ? error.message : String(error),
    });
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Gateway error." },
      { status: 502 }
    );
  }
}
