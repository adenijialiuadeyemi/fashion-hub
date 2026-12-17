import { prisma } from "@/app/database/db";

export async function getDashboardStats() {
  try {
    const [totalUsers, totalProducts, totalOrders] = await Promise.all([
      prisma.user.count(),
      prisma.product.count(),
      prisma.order.count(),
    ]);

    return {
      totalUsers,
      totalProducts,
      totalOrders,
    };
  } catch (error) {
    console.error(error);

    return {
      totalUsers: 0,
      totalProducts: 0,
      totalOrders: 0,
    };
  }
}
