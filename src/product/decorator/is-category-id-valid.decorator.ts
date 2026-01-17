import { registerDecorator, ValidationOptions } from 'class-validator';
import { IsCategoryIdValidConstraint } from '../validator/is-category-id-valid.validator';

export function IsCategoryIdValid(options?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      propertyName,
      constraints: [],
      validator: IsCategoryIdValidConstraint,
      target: object.constructor,
      options,
    });
  };
}
