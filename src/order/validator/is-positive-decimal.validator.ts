import {
  ValidatorConstraint,
  ValidatorConstraintInterface
} from 'class-validator';

@ValidatorConstraint({ name: 'isPositiveDecimal', async: false })
export class IsPositiveDecimalConstraint implements ValidatorConstraintInterface {
  validate(value: any) {
    return typeof value === 'number' && value > 0;
  }
  defaultMessage() {
    return 'Value must be a positive decimal number';
  }
}
