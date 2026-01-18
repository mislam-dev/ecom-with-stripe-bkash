import { registerDecorator, ValidationOptions } from 'class-validator';
import { IsValidProductIdAndSetPriceSubTotalConstraint } from '../validator/is-valid-produt-id-and-set-price-subtotal.validator';

export function IsValidProductIdAndSetPriceSubTotal(
  validationOptions?: ValidationOptions,
) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsValidProductIdAndSetPriceSubTotalConstraint,
    });
  };
}
