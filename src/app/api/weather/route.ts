import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const cityIds = searchParams.get("cityIds") || "101240101";

  try {
    const res = await fetch(`https://aider.meizu.com/app/weather/listWeather?cityIds=${cityIds}`, {
      next: { revalidate: 1800 } // Cache results for 30 minutes to reduce provider load
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `Failed to fetch weather from provider. Status: ${res.status}` },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error: any) {
    console.error("Weather API Proxy Error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
