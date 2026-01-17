import { registerDecorator, ValidationOptions } from 'class-validator';
import { IsUniqueCategoryConstraint } from '../validators/is-unique-category.validator';

export function IsUniqueCategory(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsUniqueCategoryConstraint,
    });
  };
}
