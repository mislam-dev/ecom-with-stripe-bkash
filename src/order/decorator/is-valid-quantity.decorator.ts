import { registerDecorator, ValidationOptions } from 'class-validator';
import { IsValidQuantityConstraint } from '../validator/is-valid-quantity.validator';

export function IsValidQuantity(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsValidQuantityConstraint,
    });
  };
}
