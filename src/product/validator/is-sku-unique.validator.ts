import { Injectable } from '@nestjs/common';
import {
  ValidatorConstraint,
  ValidatorConstraintInterface
} from 'class-validator';
import { ProductService } from '../product.service';

@ValidatorConstraint({ async: true })
@Injectable()
export class IsSkuUniqueConstraint implements ValidatorConstraintInterface {
  constructor(private readonly productService: ProductService) {}
  async validate(sku: any): Promise<boolean> {
    if (!sku) return false;
    const findProduct = await this.productService.findOneBySku(sku);
    return !findProduct;
  }
  defaultMessage?(): string {
    return `sku is already exist`;
  }
}
