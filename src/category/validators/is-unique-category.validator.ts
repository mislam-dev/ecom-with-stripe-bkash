import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { Repository } from 'typeorm';
import { Category } from '../entities/category.entity';

@ValidatorConstraint({ async: true })
@Injectable()
export class IsUniqueCategoryConstraint implements ValidatorConstraintInterface {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  async validate(name: string, args: ValidationArguments) {
    if (!name) return false;

    const category = await this.categoryRepository.findOne({ where: { name } });

    return !category;
  }

  defaultMessage(args: ValidationArguments) {
    return `Category with name "${args.value}" already exists`;
  }
}
