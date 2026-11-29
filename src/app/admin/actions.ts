"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { generateSlug } from "@/lib/utils";
import fs from "fs/promises";
import path from "path";

// Função utilitária para salvar imagem
async function saveImage(file: File): Promise<string> {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  
  const uniqueName = `${Date.now()}-${file.name.replace(/\s+/g, '-')}`;
  const uploadDir = path.join(process.cwd(), "public", "uploads");
  
  // Garantir que o diretório exista
  try {
    await fs.access(uploadDir);
  } catch {
    await fs.mkdir(uploadDir, { recursive: true });
  }

  const filePath = path.join(uploadDir, uniqueName);
  await fs.writeFile(filePath, buffer);
  
  return `/uploads/${uniqueName}`;
}

export async function createCategory(formData: FormData) {
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;

  if (!name) {
    throw new Error("Nome é obrigatório");
  }

  const slug = generateSlug(name);

  await prisma.category.create({
    data: {
      name,
      slug,
      description,
      active: true,
    },
  });

  revalidatePath("/admin/categories");
  redirect("/admin/categories");
}

export async function createProduct(formData: FormData) {
  const name = formData.get("name") as string;
  const categoryId = formData.get("categoryId") as string;
  const price = parseFloat(formData.get("price") as string);
  const quantity = parseInt(formData.get("quantity") as string, 10);
  const shortDescription = formData.get("shortDescription") as string;
  const specifications = formData.get("specifications") as string;
  const condition = formData.get("condition") as any;
  const conditionNotes = formData.get("conditionNotes") as string;
  const imageFile = formData.get("imageFile") as File | null;
  
  if (!name || !categoryId || isNaN(price)) {
    throw new Error("Preencha todos os campos obrigatórios");
  }

  const slug = generateSlug(name);
  let imageUrl = null;

  if (imageFile && imageFile.size > 0) {
    imageUrl = await saveImage(imageFile);
  }

  await prisma.product.create({
    data: {
      name,
      slug,
      categoryId,
      price,
      quantity: isNaN(quantity) ? 0 : quantity,
      shortDescription,
      specifications,
      condition: condition || "GOOD",
      conditionNotes,
      status: "AVAILABLE",
      published: true,
      publishedAt: new Date(),
      images: imageUrl ? {
        create: {
          url: imageUrl,
          storageKey: "local",
          isMain: true
        }
      } : undefined
    },
  });

  revalidatePath("/admin/products");
  revalidatePath("/");
  redirect("/admin/products");
}

export async function updateProduct(id: string, formData: FormData) {
  const name = formData.get("name") as string;
  const categoryId = formData.get("categoryId") as string;
  const price = parseFloat(formData.get("price") as string);
  const quantity = parseInt(formData.get("quantity") as string, 10);
  const shortDescription = formData.get("shortDescription") as string;
  const specifications = formData.get("specifications") as string;
  const condition = formData.get("condition") as any;
  const conditionNotes = formData.get("conditionNotes") as string;
  const imageFile = formData.get("imageFile") as File | null;
  
  if (!name || !categoryId || isNaN(price)) {
    throw new Error("Preencha todos os campos obrigatórios");
  }

  const dataToUpdate: any = {
    name,
    categoryId,
    price,
    quantity: isNaN(quantity) ? 0 : quantity,
    shortDescription,
    specifications,
    condition: condition || "GOOD",
    conditionNotes,
  };

  // Se tem nova imagem
  if (imageFile && imageFile.size > 0) {
    const imageUrl = await saveImage(imageFile);
    dataToUpdate.images = {
      create: {
        url: imageUrl,
        storageKey: "local",
        isMain: true
      }
    };
  }

  await prisma.product.update({
    where: { id },
    data: dataToUpdate,
  });

  revalidatePath("/admin/products");
  revalidatePath("/");
  redirect("/admin/products");
}

export async function updateOrderStatus(orderId: string, status: any) {
  if (!orderId || !status) return { success: false, error: "Missing data" };
  try {
    await prisma.$transaction(async (tx) => {
      const order = await tx.order.update({
        where: { id: orderId },
        data: { status },
        include: { items: true }
      });

      if (status === 'CANCELLED') {
        const productIds = order.items.map(i => i.productId).filter(Boolean) as string[];
        if (productIds.length > 0) {
          await tx.product.updateMany({
            where: { id: { in: productIds } },
            data: { status: 'AVAILABLE' }
          });
        }
      } else if (status === 'PAID' || status === 'COMPLETED') {
        const productIds = order.items.map(i => i.productId).filter(Boolean) as string[];
        if (productIds.length > 0) {
          await tx.product.updateMany({
            where: { id: { in: productIds } },
            data: { status: 'SOLD' }
          });
        }
      }
    });

    revalidatePath("/admin/orders");
    revalidatePath("/admin/products");
    revalidatePath("/");
    return { success: true };
  } catch (error) {
    console.error("Failed to update status:", error);
    return { success: false, error: "Failed to update status" };
  }
}
