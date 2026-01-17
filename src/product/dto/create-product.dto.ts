import { Type } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Min,
} from 'class-validator';
import { IsCategoryIdValid } from '../decorator/is-category-id-valid.decorator';
import { IsSkuUnique } from '../decorator/is-sku-unique.decorator';
import { ProductStatus } from '../entities/product.entity';

export class CreateProductDto {
  @IsNotEmpty()
  @IsUUID()
  @IsCategoryIdValid()
  categoryId: string;

  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  @IsSkuUnique()
  sku: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsNotEmpty()
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Type(() => Number)
  price: number;

  @IsNotEmpty()
  @IsInt()
  @Min(0)
  @Type(() => Number)
  stock: number;

  @IsOptional()
  @IsEnum(ProductStatus)
  status?: ProductStatus;
}
