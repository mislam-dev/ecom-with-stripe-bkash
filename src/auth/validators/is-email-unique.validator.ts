import { Injectable } from '@nestjs/common';
import {
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { UserService } from 'src/user/user.service';

@ValidatorConstraint({ async: true })
@Injectable()
export class IsEmailUniqueConstraints implements ValidatorConstraintInterface {
  constructor(private readonly userService: UserService) {}
  async validate(email: string): Promise<boolean> {
    if (!email) return false;
    const findUser = await this.userService.findOneByEmail(email);
    return !findUser;
  }
  defaultMessage?(validationArguments?: ValidationArguments): string {
    return `${validationArguments?.property} must be unique!`;
  }
}
