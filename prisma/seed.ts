import "dotenv/config";
import { PrismaClient, Role } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding database...");

  // Clean existing data
  await prisma.adminLog.deleteMany();
  await prisma.inventory.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.review.deleteMany();
  await prisma.wishlistItem.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.address.deleteMany();
  await prisma.coupon.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.user.deleteMany();

  // Create admin user
  const adminPassword = await bcrypt.hash("admin123", 12);
  const admin = await prisma.user.create({
    data: {
      id: uuidv4(),
      name: "Admin User",
      email: "admin@fabriqlo.com",
      passwordHash: adminPassword,
      role: "ADMIN",
    },
  });
  console.log(`  ✓ Admin: admin@fabriqlo.com / admin123`);

  // Create demo user
  const userPassword = await bcrypt.hash("user1234", 12);
  const demoUser = await prisma.user.create({
    data: {
      id: uuidv4(),
      name: "Alex Martinez",
      email: "alex@example.com",
      passwordHash: userPassword,
      role: "USER",
    },
  });
  console.log(`  ✓ User: alex@example.com / user1234`);

  // Create categories
  const categories = await Promise.all([
    prisma.category.create({
      data: { id: uuidv4(), name: "Men", slug: "men", description: "Men's fashion and apparel" },
    }),
    prisma.category.create({
      data: { id: uuidv4(), name: "Women", slug: "women", description: "Women's fashion and apparel" },
    }),
    prisma.category.create({
      data: { id: uuidv4(), name: "Kids", slug: "kids", description: "Kids' fashion and apparel" },
    }),
    prisma.category.create({
      data: { id: uuidv4(), name: "Shoes", slug: "shoes", description: "Footwear collection" },
    }),
    prisma.category.create({
      data: { id: uuidv4(), name: "Accessories", slug: "accessories", description: "Accessories collection" },
    }),
  ]);

  const [men, women, kids, shoes, accessories] = categories;
  console.log(`  ✓ ${categories.length} categories created`);

  // Product data
  const productsData = [
    {
      name: "Classic Heavyweight Hoodie",
      slug: "classic-heavyweight-hoodie",
      description: "Premium heavyweight cotton hoodie with a relaxed fit. Features ribbed cuffs and hem, kangaroo pocket, and a drawstring hood. Perfect for layering or wearing solo.",
      brand: "Fabriqlo",
      basePrice: 89.99,
      discount: 0,
      categoryId: men.id,
      featured: true,
      material: "100% Organic Cotton",
      fit: "Relaxed fit",
      careInstructions: "Machine wash cold, tumble dry low",
      tags: ["hoodie", "cotton", "men", "casual"],
      variants: [
        { color: "Black", colorHex: "#111111", sizes: ["S", "M", "L", "XL", "XXL"] },
        { color: "Heather Gray", colorHex: "#9CA3AF", sizes: ["S", "M", "L", "XL"] },
        { color: "Navy", colorHex: "#1E3A5F", sizes: ["M", "L", "XL", "XXL"] },
      ],
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
    },
    {
      name: "Slim Fit Denim Jeans",
      slug: "slim-fit-denim-jeans",
      description: "Modern slim fit jeans crafted from premium stretch denim. Features a classic five-pocket design with a mid-rise waist.",
      brand: "Fabriqlo",
      basePrice: 79.99,
      discount: 20,
      categoryId: men.id,
      featured: true,
      material: "98% Cotton, 2% Elastane",
      fit: "Slim fit",
      careInstructions: "Machine wash cold, hang dry",
      tags: ["jeans", "denim", "men", "bottoms"],
      variants: [
        { color: "Indigo", colorHex: "#2F4F7C", sizes: ["30", "32", "34", "36"] },
        { color: "Black", colorHex: "#111111", sizes: ["30", "32", "34", "36"] },
        { color: "Light Wash", colorHex: "#6B8EB5", sizes: ["32", "34"] },
      ],
      image: "https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=800&q=80",
    },
    {
      name: "Essential Crewneck Tee",
      slug: "essential-crewneck-tee",
      description: "A wardrobe staple. Our essential crewneck t-shirt is made from premium ringspun cotton for a soft, breathable feel.",
      brand: "Fabriqlo",
      basePrice: 34.99,
      discount: 0,
      categoryId: men.id,
      featured: false,
      material: "100% Ringspun Cotton",
      fit: "Regular fit",
      careInstructions: "Machine wash cold, do not bleach",
      tags: ["t-shirt", "essential", "men", "casual"],
      variants: [
        { color: "White", colorHex: "#FFFFFF", sizes: ["XS", "S", "M", "L", "XL", "XXL"] },
        { color: "Black", colorHex: "#111111", sizes: ["XS", "S", "M", "L", "XL", "XXL"] },
        { color: "Olive", colorHex: "#556B2F", sizes: ["S", "M", "L", "XL"] },
      ],
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    },
    {
      name: "Floral Summer Dress",
      slug: "floral-summer-dress",
      description: "A beautiful floral print dress perfect for summer days. Features a flowy silhouette, v-neckline, and adjustable waist tie.",
      brand: "Fabriqlo",
      basePrice: 69.99,
      discount: 15,
      categoryId: women.id,
      featured: true,
      material: "100% Viscose",
      fit: "Relaxed fit",
      careInstructions: "Hand wash cold, line dry",
      tags: ["dress", "floral", "women", "summer"],
      variants: [
        { color: "Blush Pink", colorHex: "#E8A0BF", sizes: ["XS", "S", "M", "L"] },
        { color: "Sky Blue", colorHex: "#87CEEB", sizes: ["S", "M", "L", "XL"] },
      ],
      image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&q=80",
    },
    {
      name: "Tailored Blazer",
      slug: "tailored-blazer",
      description: "A sharp tailored blazer for the modern woman. Crafted from a premium wool blend with a slim, feminine cut.",
      brand: "Fabriqlo",
      basePrice: 199.99,
      discount: 0,
      categoryId: women.id,
      featured: false,
      material: "80% Wool, 20% Polyester",
      fit: "Tailored fit",
      careInstructions: "Dry clean only",
      tags: ["blazer", "formal", "women", "tailored"],
      variants: [
        { color: "Charcoal", colorHex: "#36454F", sizes: ["XS", "S", "M", "L"] },
        { color: "Black", colorHex: "#111111", sizes: ["XS", "S", "M", "L", "XL"] },
        { color: "Cream", colorHex: "#FFFDD0", sizes: ["S", "M", "L"] },
      ],
      image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80",
    },
    {
      name: "Leather Crossbody Bag",
      slug: "leather-crossbody-bag",
      description: "A sleek crossbody bag crafted from genuine leather. Features multiple compartments, adjustable strap, and gold-tone hardware.",
      brand: "Fabriqlo",
      basePrice: 129.99,
      discount: 10,
      categoryId: accessories.id,
      featured: true,
      material: "Genuine Leather",
      fit: "One size",
      careInstructions: "Wipe clean with damp cloth",
      tags: ["bag", "leather", "accessories", "crossbody"],
      variants: [
        { color: "Tan", colorHex: "#D2B48C", sizes: ["One Size"] },
        { color: "Black", colorHex: "#111111", sizes: ["One Size"] },
      ],
      image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
    },
    {
      name: "Premium Running Sneakers",
      slug: "premium-running-sneakers",
      description: "High-performance running sneakers with responsive cushioning and breathable mesh upper. Designed for comfort and speed.",
      brand: "Fabriqlo",
      basePrice: 149.99,
      discount: 0,
      categoryId: shoes.id,
      featured: true,
      material: "Mesh & Synthetic",
      fit: "True to size",
      careInstructions: "Spot clean with mild soap",
      tags: ["sneakers", "running", "shoes", "athletic"],
      variants: [
        { color: "White/Black", colorHex: "#F5F5F5", sizes: ["7", "8", "9", "10", "11", "12"] },
        { color: "Black/Red", colorHex: "#1A1A1A", sizes: ["8", "9", "10", "11"] },
        { color: "Navy/White", colorHex: "#1E3A5F", sizes: ["7", "8", "9", "10"] },
      ],
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    },
    {
      name: "Kids Graphic Tee",
      slug: "kids-graphic-tee",
      description: "A fun graphic t-shirt for kids. Made from soft cotton with a playful design that kids love.",
      brand: "Fabriqlo",
      basePrice: 24.99,
      discount: 0,
      categoryId: kids.id,
      featured: false,
      material: "100% Cotton",
      fit: "Regular fit",
      careInstructions: "Machine washable",
      tags: ["kids", "t-shirt", "graphic", "casual"],
      variants: [
        { color: "White", colorHex: "#FFFFFF", sizes: ["2T", "3T", "4T", "5", "6", "8"] },
        { color: "Blue", colorHex: "#4169E1", sizes: ["2T", "3T", "4T", "5", "6"] },
      ],
      image: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=800&q=80",
    },
    {
      name: "Wool Cashmere Scarf",
      slug: "wool-cashmere-scarf",
      description: "Luxuriously soft wool and cashmere blend scarf. The perfect accessory for cooler months.",
      brand: "Fabriqlo",
      basePrice: 59.99,
      discount: 25,
      categoryId: accessories.id,
      featured: false,
      material: "70% Wool, 30% Cashmere",
      fit: "One size",
      careInstructions: "Dry clean recommended",
      tags: ["scarf", "wool", "cashmere", "winter", "accessories"],
      variants: [
        { color: "Burgundy", colorHex: "#800020", sizes: ["One Size"] },
        { color: "Charcoal", colorHex: "#36454F", sizes: ["One Size"] },
        { color: "Camel", colorHex: "#C19A6B", sizes: ["One Size"] },
      ],
      image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80",
    },
    {
      name: "Wide Leg Trousers",
      slug: "wide-leg-trousers",
      description: "Elegant wide leg trousers in a lightweight fabric. Features a high-rise waist and flowy silhouette.",
      brand: "Fabriqlo",
      basePrice: 89.99,
      discount: 0,
      categoryId: women.id,
      featured: false,
      material: "100% Polyester",
      fit: "Wide leg",
      careInstructions: "Machine wash cold, hang dry",
      tags: ["trousers", "women", "wide leg", "formal"],
      variants: [
        { color: "Black", colorHex: "#111111", sizes: ["XS", "S", "M", "L", "XL"] },
        { color: "Navy", colorHex: "#1E3A5F", sizes: ["XS", "S", "M", "L"] },
        { color: "Beige", colorHex: "#F5F5DC", sizes: ["S", "M", "L", "XL"] },
      ],
      image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80",
    },
    {
      name: "Bomber Jacket",
      slug: "bomber-jacket",
      description: "Classic bomber jacket with a modern twist. Features a satin finish, ribbed cuffs, and a full zip closure.",
      brand: "Fabriqlo",
      basePrice: 159.99,
      discount: 30,
      categoryId: men.id,
      featured: true,
      material: "100% Nylon",
      fit: "Regular fit",
      careInstructions: "Spot clean or dry clean",
      tags: ["jacket", "bomber", "men", "outerwear"],
      variants: [
        { color: "Olive", colorHex: "#556B2F", sizes: ["S", "M", "L", "XL", "XXL"] },
        { color: "Black", colorHex: "#111111", sizes: ["S", "M", "L", "XL"] },
        { color: "Navy", colorHex: "#1E3A5F", sizes: ["M", "L", "XL"] },
      ],
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
    },
    {
      name: "Leather Ankle Boots",
      slug: "leather-ankle-boots",
      description: "Premium leather ankle boots with a chunky sole. Features side zipper for easy wear and cushioned insole.",
      brand: "Fabriqlo",
      basePrice: 189.99,
      discount: 0,
      categoryId: shoes.id,
      featured: false,
      material: "Genuine Leather",
      fit: "True to size",
      careInstructions: "Wipe clean, condition leather",
      tags: ["boots", "leather", "shoes", "ankle"],
      variants: [
        { color: "Brown", colorHex: "#8B4513", sizes: ["7", "8", "9", "10", "11"] },
        { color: "Black", colorHex: "#111111", sizes: ["7", "8", "9", "10", "11"] },
      ],
      image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=800&q=80",
    },
  ];

  const imagePool = [
    "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80",
    "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80",
    "https://images.unsplash.com/photo-1564859228273-274232fdb516?w=800&q=80",
    "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
    "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800&q=80",
  ];

  for (const pData of productsData) {
    const productId = uuidv4();

    const product = await prisma.product.create({
      data: {
        id: productId,
        name: pData.name,
        slug: pData.slug,
        description: pData.description,
        brand: pData.brand,
        basePrice: pData.basePrice,
        discount: pData.discount,
        categoryId: pData.categoryId,
        featured: pData.featured,
        material: pData.material,
        fit: pData.fit,
        careInstructions: pData.careInstructions,
        tags: pData.tags,
        status: "ACTIVE",
      },
    });

    // Create main product image
    await prisma.productImage.create({
      data: {
        id: uuidv4(),
        productId: product.id,
        url: pData.image,
        alt: pData.name,
        order: 0,
      },
    });

    // Create additional images
    for (let i = 0; i < 3; i++) {
      await prisma.productImage.create({
        data: {
          id: uuidv4(),
          productId: product.id,
          url: imagePool[i % imagePool.length],
          alt: `${pData.name} - View ${i + 2}`,
          order: i + 1,
        },
      });
    }

    // Create variants and inventory
    for (const variant of pData.variants) {
      for (const size of variant.sizes) {
        const variantId = uuidv4();
        const sku = `${pData.slug.toUpperCase().replace(/-/g, "_")}_${variant.color.replace(/[^a-zA-Z0-9]/g, "_").toUpperCase()}_${size.replace(/[^a-zA-Z0-9]/g, "_").toUpperCase()}`;
        const stock = Math.floor(Math.random() * 30) + 5;

        await prisma.productVariant.create({
          data: {
            id: variantId,
            productId: product.id,
            color: variant.color,
            colorHex: variant.colorHex,
            size,
            sku,
            stock,
          },
        });

        await prisma.inventory.create({
          data: {
            id: uuidv4(),
            variantId,
            quantity: stock,
            reserved: 0,
            lowStock: 10,
          },
        });
      }
    }
  }
  console.log(`  ✓ ${productsData.length} products created with variants`);

  // Create coupons
  await prisma.coupon.createMany({
    data: [
      { code: "WELCOME10", discount: 10, type: "percentage", maxUses: 100, isActive: true },
      { code: "SUMMER20", discount: 20, type: "percentage", minOrder: 50, maxUses: 200, isActive: true },
      { code: "FREESHIP", discount: 100, type: "free_shipping", minOrder: 100, maxUses: 500, isActive: true },
    ],
  });
  console.log(`  ✓ 3 coupons created`);

  // Create a sample order
  const sampleProducts = await prisma.product.findMany({ take: 2, include: { variants: { take: 1 }, images: { take: 1 } } });
  if (sampleProducts.length > 0) {
    const order = await prisma.order.create({
      data: {
        orderNumber: "FAB-SEED001",
        userId: demoUser.id,
        status: "DELIVERED",
        subtotal: 169.98,
        shippingCost: 0,
        tax: 13.60,
        total: 183.58,
        paymentMethod: "card",
        paymentStatus: "paid",
      },
    });

    for (const product of sampleProducts) {
      await prisma.orderItem.create({
        data: {
          orderId: order.id,
          productId: product.id,
          variantId: product.variants[0]?.id || null,
          name: product.name,
          sku: product.variants[0]?.sku || null,
          price: product.basePrice,
          quantity: 1,
          image: product.images[0]?.url || null,
        },
      });
    }
  }
  console.log(`  ✓ 1 sample order created`);

  // Create sample review
  const reviewProduct = await prisma.product.findFirst();
  if (reviewProduct) {
    await prisma.review.create({
      data: {
        productId: reviewProduct.id,
        userId: demoUser.id,
        rating: 5,
        title: "Amazing quality!",
        comment: "Absolutely love this piece. The fabric quality is outstanding and the fit is perfect. Will definitely be buying more from Fabriqlo.",
      },
    });
  }
  console.log(`  ✓ 1 sample review created`);

  console.log("\n✅ Seeding complete!");
  console.log("\n📧 Demo Accounts:");
  console.log("  Admin: admin@fabriqlo.com / admin123");
  console.log("  User:  alex@example.com   / user1234");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
