import { IsString, IsInt, Min, IsNotEmpty } from "class-validator";

export class CreateCartItemDto {
  @IsString()
  @IsNotEmpty()
  productId: string;

  @IsInt()
  @Min(1)
  quantity: number;
}
