"use server";
import cloudinary from "@/lib/cloudinary";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "../Auth/require-admin";
import { prisma } from "@/app/database/db";

export async function deleteProduct(productId: string) {
  try {
    await requireAdmin();

    const product = await prisma.product.findUnique({
      where: {
        id: productId,
      },
      include: {
        images: true,
      },
    });

    if (!product) {
      return {
        success: false,
        message: "Product not found.",
      };
    }

    // delete product images from cloud
    await Promise.all(
      product.images.map((image) =>
        cloudinary.uploader.destroy(image.publicId)
      )
    );

    // delete the product
    await prisma.product.delete({
      where: {
        id: productId,
      },
    });

    revalidatePath("/admin/products");

    return {
      success: true,
      message: "Product deleted successfully.",
    };
  } catch (error) {
    console.error("Failed to delete product:", error);

    return {
      success: false,
      message: "Failed to delete product.",
    };
  }
}
