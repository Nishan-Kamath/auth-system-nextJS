import bcrypt from "bcrypt";
import { prisma } from "../lib/prisma";


async function main() {
  const password = await bcrypt.hash("123456", 10);

  await prisma.user.create({
    data: {
      email: "nishan@algoorbit.in",
      password,
    },
  });

  console.log("✅ Test user created");
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });