import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  UseGuards,
  Request,
  Body,
} from "@nestjs/common";
import { WishlistService } from "./wishlist.service";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";

@Controller("wishlist")
@UseGuards(JwtAuthGuard)
export class WishlistController {
  constructor(private readonly wishlistService: WishlistService) {}

  @Get()
  getWishlist(@Request() req) {
    return this.wishlistService.getWishlist(req.user.id);
  }

  @Post("items")
  addItem(@Request() req, @Body("productId") productId: string) {
    return this.wishlistService.addItem(req.user.id, productId);
  }

  @Delete("items/:productId")
  removeItem(@Request() req, @Param("productId") productId: string) {
    return this.wishlistService.removeItem(req.user.id, productId);
  }

  @Get("check/:productId")
  checkItem(@Request() req, @Param("productId") productId: string) {
    return this.wishlistService.checkItem(req.user.id, productId);
  }
}
