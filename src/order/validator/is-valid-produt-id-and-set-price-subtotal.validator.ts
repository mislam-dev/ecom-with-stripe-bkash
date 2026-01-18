import {
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { ProductService } from 'src/product/product.service';
import { CreateOrderItemDto } from '../dto/create-order.dto';

@ValidatorConstraint({ async: false })
export class IsValidProductIdAndSetPriceSubTotalConstraint implements ValidatorConstraintInterface {
  constructor(private readonly productService: ProductService) {}
  async validate(
    productId: any,
    validationArguments?: ValidationArguments,
  ): Promise<boolean> {
    if (!productId) return false;

    try {
      const product = await this.productService.findOne(productId);
      const dto = validationArguments?.object as CreateOrderItemDto;
      dto.price = Number(product.price);
      dto.subtotal = Number(product.price) * dto.quantity;
      return true;
    } catch (error) {
      return false;
    }
  }
  defaultMessage?(validationArguments?: ValidationArguments): string {
    return `${validationArguments?.property} must a valid product id`;
  }
}
