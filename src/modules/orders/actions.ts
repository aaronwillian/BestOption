"use server";

import { z } from 'zod';
import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

const checkoutSchema = z.object({
  customerName: z.string().min(3, "O nome deve ter pelo menos 3 caracteres"),
  phone: z.string().min(10, "Telefone inválido"),
  whatsapp: z.string().min(10, "WhatsApp inválido"),
  email: z.string().email("E-mail inválido").optional().or(z.literal("")),
  city: z.string().min(2, "Cidade é obrigatória"),
  state: z.string().min(2, "Estado é obrigatório"),
  deliveryMethod: z.string().min(1, "Selecione uma forma de entrega"),
  notes: z.string().optional(),
  items: z.array(z.object({
    id: z.string(),
    name: z.string(),
    price: z.number(),
    quantity: z.number().min(1),
  })).min(1, "O carrinho não pode estar vazio")
});

export async function createOrderAction(formData: FormData, cartItems: any[]) {
  try {
    const rawData = {
      customerName: formData.get('customerName'),
      phone: formData.get('phone'),
      whatsapp: formData.get('whatsapp'),
      email: formData.get('email'),
      city: formData.get('city'),
      state: formData.get('state'),
      deliveryMethod: formData.get('deliveryMethod'),
      notes: formData.get('notes'),
      items: cartItems,
    };

    const validatedData = checkoutSchema.parse(rawData);

    // Gerar um número de pedido único (Ex: #PED-123456)
    const orderNumber = `PED-${Math.floor(100000 + Math.random() * 900000)}`;

    const subtotal = validatedData.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    const session = await getServerSession(authOptions);
    const userId = session?.user?.id || null;

    // Save to database
    const order = await prisma.$transaction(async (tx) => {
      const newOrder = await tx.order.create({
        data: {
          orderNumber,
          userId,
          customerName: validatedData.customerName,
          phone: validatedData.phone,
          whatsapp: validatedData.whatsapp,
          email: validatedData.email || null,
          city: validatedData.city,
          state: validatedData.state,
          deliveryMethod: validatedData.deliveryMethod,
          notes: validatedData.notes,
          status: 'IN_PROGRESS',
          subtotal: subtotal,
          total: subtotal, // Assuming no delivery fee calc for now
          items: {
            create: validatedData.items.map(item => ({
              productId: item.id,
              productNameSnapshot: item.name,
              unitPrice: item.price,
              quantity: item.quantity,
              subtotal: item.price * item.quantity,
            }))
          }
        }
      });

      const productIds = validatedData.items.map(i => i.id);
      if (productIds.length > 0) {
        await tx.product.updateMany({
          where: { id: { in: productIds } },
          data: { status: 'RESERVED' }
        });
      }

      return newOrder;
    });

    revalidatePath("/");
    revalidatePath("/produtos");
    revalidatePath("/admin/products");
    revalidatePath("/admin/orders");

    return { success: true, orderId: order.id, orderNumber: order.orderNumber };

  } catch (error) {
    console.error("Error creating order:", error);
    if (error instanceof z.ZodError) {
      return { success: false, error: "Dados inválidos no formulário." };
    }
    return { success: false, error: "Ocorreu um erro ao processar seu pedido. Tente novamente." };
  }
}
