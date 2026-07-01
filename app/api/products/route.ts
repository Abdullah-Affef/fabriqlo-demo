import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";
  const gender = searchParams.get("gender") || "";
  const minPrice = searchParams.get("minPrice");
  const maxPrice = searchParams.get("maxPrice");
  const sort = searchParams.get("sort") || "newest";
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "12");
  const featured = searchParams.get("featured");
  const sale = searchParams.get("sale");
  const sizes = searchParams.get("sizes");
  const colors = searchParams.get("colors");
  const status = searchParams.get("status") || "ACTIVE";

  const where: any = { status };

  if (search) {
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { description: { contains: search, mode: "insensitive" } },
      { brand: { contains: search, mode: "insensitive" } },
      { tags: { has: search.toLowerCase() } },
    ];
  }

  if (category) {
    where.category = { slug: category };
  }

  if (gender) {
    where.category = {
      ...where.category,
      name: { contains: gender, mode: "insensitive" },
    };
  }

  if (featured === "true") {
    where.featured = true;
  }

  if (sale === "true") {
    where.discount = { gt: 0 };
  }

  if (minPrice || maxPrice) {
    where.basePrice = {};
    if (minPrice) where.basePrice.gte = parseFloat(minPrice);
    if (maxPrice) where.basePrice.lte = parseFloat(maxPrice);
  }

  if (sizes) {
    const sizeArr = sizes.split(",");
    where.variants = { some: { size: { in: sizeArr }, stock: { gt: 0 } } };
  }

  if (colors) {
    const colorArr = colors.split(",");
    where.variants = {
      ...where.variants,
      some: { color: { in: colorArr }, stock: { gt: 0 } },
    };
  }

  const orderBy: any =
    sort === "price-asc"
      ? { basePrice: "asc" }
      : sort === "price-desc"
      ? { basePrice: "desc" }
      : sort === "name"
      ? { name: "asc" }
      : sort === "rating"
      ? { reviews: { _count: "desc" } }
      : { createdAt: "desc" };

  try {
    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
        include: {
          images: { orderBy: { order: "asc" }, take: 2 },
          category: { select: { name: true, slug: true } },
          variants: { select: { color: true, colorHex: true, stock: true } },
          reviews: { select: { rating: true } },
        },
      }),
      prisma.product.count({ where }),
    ]);

    return NextResponse.json({
      products,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}
