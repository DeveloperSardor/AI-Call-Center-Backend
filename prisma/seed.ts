import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seed data process started...");

  // Clear existing data (using a safer approach for Prisma 6)
  await prisma.payment.deleteMany({});
  await prisma.order.deleteMany({});
  await prisma.user.deleteMany({});

  // Seed Users
  await prisma.user.create({
    data: {
      id: 1,
      name: "Ali",
      email: "ali@test.com",
      phone: "+998900000001",
    },
  });

  await prisma.user.create({
    data: {
      id: 2,
      name: "Vali",
      email: "vali@test.com",
      phone: "+998900000002",
    },
  });

  // Seed Orders
  await prisma.order.create({
    data: {
      id: 1001,
      user_id: 1,
      status: "processing",
      total_price: 120,
      delivery_status: "warehouse",
    },
  });

  await prisma.order.create({
    data: {
      id: 1002,
      user_id: 1,
      status: "shipped",
      total_price: 220,
      delivery_status: "on the way",
    },
  });

  await prisma.order.create({
    data: {
      id: 1003,
      user_id: 2,
      status: "delivered",
      total_price: 350,
      delivery_status: "delivered",
    },
  });

  // Seed Payments
  await prisma.payment.create({
    data: {
      id: 1,
      order_id: 1001,
      status: "paid",
      method: "card",
      amount: 120,
    },
  });

  await prisma.payment.create({
    data: {
      id: 2,
      order_id: 1002,
      status: "paid",
      method: "click",
      amount: 220,
    },
  });

  await prisma.payment.create({
    data: {
      id: 3,
      order_id: 1003,
      status: "paid",
      method: "payme",
      amount: 350,
    },
  });

  console.log("Seed data successfully inserted.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
