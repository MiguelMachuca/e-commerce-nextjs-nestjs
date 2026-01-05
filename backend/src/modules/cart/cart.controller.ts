import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
  Patch,
} from "@nestjs/common";
import { CartService } from "./cart.service";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { CreateCartItemDto } from "./dto/create-cart-item.dto";

@Controller("cart")
@UseGuards(JwtAuthGuard)
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  getCart(@Request() req) {
    return this.cartService.getCart(req.user.id);
  }

  @Post("items")
  addToCart(@Request() req, @Body() createCartItemDto: CreateCartItemDto) {
    return this.cartService.addToCart(
      req.user.id,
      createCartItemDto.productId,
      createCartItemDto.quantity,
    );
  }

  @Patch("items/:id")
  updateCartItem(
    @Request() req,
    @Param("id") id: string,
    @Body() body: { quantity: number },
  ) {
    return this.cartService.updateCartItem(req.user.id, id, body.quantity);
  }

  @Delete("items/:id")
  removeFromCart(@Request() req, @Param("id") id: string) {
    return this.cartService.removeFromCart(req.user.id, id);
  }
}
