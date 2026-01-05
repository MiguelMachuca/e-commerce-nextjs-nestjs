import { Injectable, BadRequestException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { CartService } from "../cart/cart.service";
import { MailService } from "../mail/mail.service";

@Injectable()
export class OrdersService {
  constructor(
    private prisma: PrismaService,
    private cartService: CartService,
    private mailService: MailService,
  ) {}

  async createOrder(
    userId: string,
    addressData: {
      address: string;
      city: string;
      postalCode: string;
      country: string;
    },
  ) {
    const cart = await this.cartService.getCart(userId);

    if (!cart.items || cart.items.length === 0) {
      throw new BadRequestException("Cart is empty");
    }

    // Calculate total
    const total = cart.items.reduce((sum, item) => {
      return sum + Number(item.product.price) * item.quantity;
    }, 0);

    // Create Order and OrderItems transactionally
    const order = await this.prisma.$transaction(async (prisma) => {
      // 1. Check Stock and Decrement
      for (const item of cart.items) {
        const product = await prisma.product.findUnique({
          where: { id: item.productId },
        });

        if (!product) {
          throw new BadRequestException(
            `Product ${item.product.name} not found`,
          );
        }

        if (product.stock < item.quantity) {
          throw new BadRequestException(
            `Insufficient stock for ${product.name}`,
          );
        }

        await prisma.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }

      // 2. Create Order
      const newOrder = await prisma.order.create({
        data: {
          userId,
          total,
          status: "PENDING",
          ...addressData, // Save address
          items: {
            create: cart.items.map((item) => ({
              productId: item.productId,
              quantity: item.quantity,
              price: item.product.price,
            })),
          },
        },
        include: { items: true },
      });

      // 3. Clear Cart
      await prisma.cartItem.deleteMany({
        where: { cartId: cart.id },
      });

      return newOrder;
    });

    // Send Email
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (user) {
      await this.mailService.sendOrderConfirmation(
        user.email,
        order.id,
        Number(order.total),
      );
    }

    return order;
  }

  async getOrders(userId?: string) {
    const where = userId ? { userId } : {};
    return this.prisma.order.findMany({
      where,
      include: {
        user: {
          select: { name: true, email: true },
        },
        items: {
          include: { product: true },
        },
        _count: {
          select: { items: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  }

  async findOne(id: string) {
    const order = await this.prisma.order.findUnique({
      where: { id },
      include: {
        user: {
          select: { name: true, email: true },
        },
        items: {
          include: { product: true },
        },
      },
    });

    if (!order) {
      throw new BadRequestException("Order not found");
    }

    return order;
  }

  async updateStatus(id: string, status: string) {
    return this.prisma.order.update({
      where: { id },
      data: { status },
    });
  }
}
