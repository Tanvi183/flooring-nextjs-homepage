import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { DiscountSettings } from "@/types/discount";

const DATA_FILE_PATH = path.join(process.cwd(), "data", "discounts.json");

const DEFAULT_SETTINGS: DiscountSettings = {
  isEnabled: true,
  headline: "EARLY BLACK FRIDAY SALE - UP TO 75% OFF",
  viewAllText: "View All Sale",
  viewAllLink: "#products",
  items: [
    {
      id: "sale-1",
      title: "ALL SALE PRODUCTS",
      priceNote: "From ৳140 per sq.ft. • From £16.99 per m²",
      badge: "UP TO 75% OFF",
      image: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=1200&q=85",
      linkText: "Shop Now",
      linkUrl: "#products",
      isActive: true,
    },
    {
      id: "sale-2",
      title: "ENGINEERED WOOD FLOORING SALE",
      priceNote: "From ৳195 per sq.ft. • From £21.25 per m²",
      badge: "SAVE 45%",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
      linkText: "Shop Now",
      linkUrl: "#products",
      isActive: true,
    },
    {
      id: "sale-3",
      title: "VINYL FLOORING SALE",
      priceNote: "From ৳125 per sq.ft. • From £16.99 per m²",
      badge: "SPECIAL OFFER",
      image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
      linkText: "Shop Now",
      linkUrl: "#products",
      isActive: true,
    },
  ],
};

async function readDiscounts(): Promise<DiscountSettings> {
  try {
    const raw = await fs.readFile(DATA_FILE_PATH, "utf-8");
    return JSON.parse(raw) as DiscountSettings;
  } catch (error) {
    // If file does not exist, initialize it
    await writeDiscounts(DEFAULT_SETTINGS);
    return DEFAULT_SETTINGS;
  }
}

async function writeDiscounts(data: DiscountSettings): Promise<void> {
  const dir = path.dirname(DATA_FILE_PATH);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(DATA_FILE_PATH, JSON.stringify(data, null, 2), "utf-8");
}

export async function GET() {
  const data = await readDiscounts();
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "no-store, max-age=0",
    },
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<DiscountSettings>;

    const current = await readDiscounts();
    const updated: DiscountSettings = {
      isEnabled: typeof body.isEnabled === "boolean" ? body.isEnabled : current.isEnabled,
      headline: body.headline?.trim() || current.headline,
      viewAllText: body.viewAllText?.trim() || current.viewAllText,
      viewAllLink: body.viewAllLink?.trim() || current.viewAllLink,
      items: Array.isArray(body.items) ? body.items : current.items,
    };

    await writeDiscounts(updated);
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to update discount settings" },
      { status: 500 }
    );
  }
}

