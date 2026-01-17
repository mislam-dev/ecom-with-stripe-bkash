import {
  registerDecorator,
  ValidationOptions
} from 'class-validator';
import { IsSkuUniqueConstraint } from '../validator/is-sku-unique.validator';

export function IsSkuUnique(options?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      propertyName,
      constraints: [],
      validator: IsSkuUniqueConstraint,
      target: object.constructor,
      options,
    });
  };
}
