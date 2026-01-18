import {
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { ProductService } from 'src/product/product.service';
import { CreateOrderItemDto } from '../dto/create-order.dto';

@ValidatorConstraint({ async: true })
export class IsValidQuantityConstraint implements ValidatorConstraintInterface {
  constructor(private readonly productService: ProductService) {}
  async validate(
    quantity: number,
    validationArguments?: ValidationArguments,
  ): Promise<boolean> {
    if (!quantity) return false;
    try {
      const dto = validationArguments?.object as CreateOrderItemDto;
      const findProduct = await this.productService.findOne(dto.productId);
      return quantity <= findProduct.stock;
    } catch (error) {
      return false;
    }
  }
  defaultMessage?(validationArguments?: ValidationArguments): string {
    return `Quantity is overflowed or product id is invalid!`;
  }
}
