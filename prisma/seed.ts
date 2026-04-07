import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("demo123", 10);

  await prisma.booking.deleteMany();
  await prisma.availability.deleteMany();
  await prisma.facility.deleteMany();
  await prisma.user.deleteMany();

  const p1 = await prisma.user.create({
    data: {
      email: "provider1@demo.com",
      password,
      role: "provider",
      name: "Jordan Mills",
    },
  });
  const p2 = await prisma.user.create({
    data: {
      email: "provider2@demo.com",
      password,
      role: "provider",
      name: "Riley Chen",
    },
  });
  const p3 = await prisma.user.create({
    data: {
      email: "provider3@demo.com",
      password,
      role: "provider",
      name: "Sam Okonkwo",
    },
  });

  await prisma.user.create({
    data: {
      email: "caregiver@demo.com",
      password,
      role: "caregiver",
      name: "Alex Rivera",
    },
  });

  const f1 = await prisma.facility.create({
    data: {
      name: "Maple Respite Home",
      address: "1200 Oak St, Portland, OR",
      description:
        "Quiet residential home with a sunny garden. Staff on site 24/7 for short respite stays.",
      careLevels: ["Basic", "Assisted"],
      ownerId: p1.id,
    },
  });

  const f2 = await prisma.facility.create({
    data: {
      name: "Sunrise Care Cottage",
      address: "88 Pine Ave, Seattle, WA",
      description:
        "Small six-bed cottage focused on personalized care and family communication.",
      careLevels: ["Assisted", "Memory Care"],
      ownerId: p2.id,
    },
  });

  const f3 = await prisma.facility.create({
    data: {
      name: "Harbor View Respite",
      address: "400 Bay Rd, Portland, OR",
      description:
        "Water views and accessible common areas. Ideal for 3–9 day caregiver breaks.",
      careLevels: ["Basic", "Memory Care"],
      ownerId: p3.id,
    },
  });

  await prisma.availability.createMany({
    data: [
      {
        facilityId: f1.id,
        startDate: new Date("2026-04-01T12:00:00.000Z"),
        endDate: new Date("2026-06-30T12:00:00.000Z"),
        pricePerDay: 185,
        careLevel: "Basic",
      },
      {
        facilityId: f1.id,
        startDate: new Date("2026-05-01T12:00:00.000Z"),
        endDate: new Date("2026-07-15T12:00:00.000Z"),
        pricePerDay: 210,
        careLevel: "Assisted",
      },
      {
        facilityId: f2.id,
        startDate: new Date("2026-04-10T12:00:00.000Z"),
        endDate: new Date("2026-08-01T12:00:00.000Z"),
        pricePerDay: 225,
        careLevel: "Assisted",
      },
      {
        facilityId: f2.id,
        startDate: new Date("2026-04-15T12:00:00.000Z"),
        endDate: new Date("2026-05-30T12:00:00.000Z"),
        pricePerDay: 265,
        careLevel: "Memory Care",
      },
      {
        facilityId: f3.id,
        startDate: new Date("2026-04-05T12:00:00.000Z"),
        endDate: new Date("2026-09-01T12:00:00.000Z"),
        pricePerDay: 195,
        careLevel: "Memory Care",
      },
    ],
  });

  console.log("Seed complete: 3 providers, 1 caregiver, 3 facilities, 5 availability rows.");
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
