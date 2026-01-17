import { Injectable } from '@nestjs/common';
import {
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { CategoryService } from 'src/category/category.service';

@ValidatorConstraint({ async: true })
@Injectable()
export class IsCategoryIdValidConstraint implements ValidatorConstraintInterface {
  constructor(private readonly categoryService: CategoryService) {}
  async validate(categoryId: any): Promise<boolean> {
    if (!categoryId) return false;
    try {
      await this.categoryService.findOne(categoryId);
      return true;
    } catch (error) {
      return false;
    }
  }
  defaultMessage?(): string {
    return `categoryId is not valid!`;
  }
}
