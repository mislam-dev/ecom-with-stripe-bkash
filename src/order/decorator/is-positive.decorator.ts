import { registerDecorator, ValidationOptions } from 'class-validator';
import { IsPositiveDecimalConstraint } from '../validator/is-positive-decimal.validator';

export function IsPositiveDecimal(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsPositiveDecimalConstraint,
    });
  };
}
