import { Exclude, Type } from 'class-transformer';
import {
  IsArray,
  IsInt,
  IsNotEmpty,
  IsString,
  IsUUID,
  Min,
  ValidateNested,
} from 'class-validator';
import { IsValidProductIdAndSetPriceSubTotal } from '../decorator/is-valid-produt-id-and-set-price-subtotal.decorator';
import { IsValidQuantity } from '../decorator/is-valid-quantity.decorator';

export class CreateOrderItemDto {
  @IsString()
  @IsNotEmpty()
  @IsUUID()
  @IsValidProductIdAndSetPriceSubTotal()
  productId: string;

  @IsInt()
  @Min(1)
  @IsValidQuantity()
  quantity: number;

  @Exclude({ toClassOnly: true })
  price: number;

  @Exclude({ toClassOnly: true })
  subtotal: number;
}

export class CreateOrderDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateOrderItemDto)
  items: CreateOrderItemDto[];
}
