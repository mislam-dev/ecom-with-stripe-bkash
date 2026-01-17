import { registerDecorator, ValidationOptions } from 'class-validator';
import { IsEmailUniqueConstraints } from '../validators/is-email-unique.validator';

export function IsEmailUnique(options?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      propertyName,
      target: object.constructor,
      validator: IsEmailUniqueConstraints,
      options,
      constraints: [],
    });
  };
}
