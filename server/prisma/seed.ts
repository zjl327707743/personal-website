import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const admin = await prisma.admin.upsert({
    where: { username: "carlo" },
    update: {},
    create: {
      username: "carlo",
      email: "hello@carlozhao.dev",
      passwordHash: await bcrypt.hash("changeme", 12),
      displayName: "Carlo Zhao",
      role: "admin",
    },
  });

  await prisma.category.createMany({
    data: [
      { name: "技术", slug: "tech", icon: "Code", color: "#6366f1" },
      { name: "生活", slug: "life", icon: "Coffee", color: "#10b981" },
      { name: "随笔", slug: "essays", icon: "Pen", color: "#f59e0b" },
    ],
    skipDuplicates: true,
  });

  await prisma.tag.createMany({
    data: [
      { name: "React", slug: "react", color: "#61dafb" },
      { name: "TypeScript", slug: "typescript", color: "#3178c6" },
      { name: "Node.js", slug: "nodejs", color: "#339933" },
      { name: "PostgreSQL", slug: "postgresql", color: "#4169e1" },
      { name: "性能优化", slug: "performance", color: "#f59e0b" },
    ],
    skipDuplicates: true,
  });

  await prisma.profile.upsert({
    where: { adminId: admin.id },
    update: {},
    create: {
      adminId: admin.id,
      fullName: "Carlo Zhao",
      jobTitle: "Full-Stack Developer",
      rotatingTitles: ["Full-Stack Developer", "Open Source Enthusiast", "AI Tooling Builder"],
      subtitle: "我构建能让人眼前一亮的数字产品",
      bio: "我关注产品、工程与体验的交叉点。",
      location: "Shanghai, China",
      socialLinks: {
        github: "https://github.com/zjl327707743",
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com",
      },
    },
  });
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
