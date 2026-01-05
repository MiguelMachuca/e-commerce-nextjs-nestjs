import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { ProductsModule } from "./modules/products/products.module";
import { PrismaModule } from "./prisma/prisma.module";
import { UsersModule } from "./modules/users/users.module";
import { AuthModule } from "./modules/auth/auth.module";
import { CartModule } from "./modules/cart/cart.module";
import { OrdersModule } from "./modules/orders/orders.module";
import { FilesModule } from "./modules/files/files.module";
import { CategoriesModule } from "./modules/categories/categories.module";
import { PaymentsModule } from "./modules/payments/payments.module";
import { WishlistModule } from "./modules/wishlist/wishlist.module";
import { MailModule } from "./modules/mail/mail.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    ProductsModule,
    UsersModule,
    AuthModule,
    CartModule,
    OrdersModule,
    FilesModule,
    CategoriesModule,
    PaymentsModule,
    WishlistModule,
    MailModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
