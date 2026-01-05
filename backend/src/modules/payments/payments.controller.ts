import { Controller, Post, Body, Param, UseGuards, Req } from "@nestjs/common";
import { PaymentsService } from "./payments.service";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { OrdersService } from "../orders/orders.service";

@Controller("payments")
export class PaymentsController {
  constructor(
    private readonly paymentsService: PaymentsService,
    private readonly ordersService: OrdersService,
  ) {}

  @Post("create-order")
  @UseGuards(JwtAuthGuard)
  async createOrder(@Body() body: { amount: number; currency?: string }) {
    return this.paymentsService.createPaymentOrder(body.amount, body.currency);
  }

  @Post("capture-order")
  @UseGuards(JwtAuthGuard)
  async captureOrder(
    @Body()
    body: {
      orderId: string;
      address: {
        address: string;
        city: string;
        postalCode: string;
        country: string;
      };
    },
    @Req() req,
  ) {
    const capture = await this.paymentsService.capturePayment(body.orderId);

    // Create order in DB after successful payment
    // Note: In a real app, verify capture status is 'COMPLETED'
    const dbOrder = await this.ordersService.createOrder(
      req.user.id,
      body.address,
    );

    return { ...capture, dbOrderId: dbOrder.id };
  }
}
