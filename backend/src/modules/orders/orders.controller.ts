import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  UseGuards,
  Request,
} from "@nestjs/common";
import { OrdersService } from "./orders.service";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";

@Controller("orders")
@UseGuards(JwtAuthGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  createOrder(
    @Request() req,
    @Body()
    body: {
      address: string;
      city: string;
      postalCode: string;
      country: string;
    },
  ) {
    return this.ordersService.createOrder(req.user.id, body);
  }

  @Get()
  getOrders(@Request() req) {
    // If admin, return all orders. If user, return only their orders.
    const userId = req.user.role === "ADMIN" ? undefined : req.user.id;
    return this.ordersService.getOrders(userId);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.ordersService.findOne(id);
  }

  @Patch(":id/status")
  updateStatus(@Param("id") id: string, @Body() body: { status: string }) {
    return this.ordersService.updateStatus(id, body.status);
  }
}
