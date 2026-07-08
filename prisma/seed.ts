import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding FYRA database...");

  const merchants = await Promise.all([
    prisma.merchant.upsert({
      where: { id: "00000000-0000-0000-0000-000000000001" },
      update: {},
      create: {
        id: "00000000-0000-0000-0000-000000000001",
        name: "OXXO",
        rfc: "ODO120601AB1",
        portalUrl: "https://facturacion.oxxo.com",
        category: "Conveniencia",
      },
    }),
    prisma.merchant.upsert({
      where: { id: "00000000-0000-0000-0000-000000000002" },
      update: {},
      create: {
        id: "00000000-0000-0000-0000-000000000002",
        name: "Walmart",
        rfc: "WME920101AB2",
        portalUrl: "https://facturacion.walmart.com.mx",
        category: "Retail",
      },
    }),
    prisma.merchant.upsert({
      where: { id: "00000000-0000-0000-0000-000000000003" },
      update: {},
      create: {
        id: "00000000-0000-0000-0000-000000000003",
        name: "Starbucks",
        rfc: "SME080101AB3",
        portalUrl: "https://facturacion.starbucks.com.mx",
        category: "Restaurantes",
      },
    }),
  ]);

  console.log(`✅ Created ${merchants.length} merchants`);
  console.log("🎉 Seed completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
