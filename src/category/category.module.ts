import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoryController } from './category.controller';
import { CategoryService } from './category.service';
import { Category } from './entities/category.entity';
import { IsUniqueCategoryConstraint } from './validators/is-unique-category.validator';

@Module({
  imports: [TypeOrmModule.forFeature([Category])],
  controllers: [CategoryController],
  providers: [
    CategoryService,
    IsUniqueCategoryConstraint, // Register the custom validator here
  ],
  exports: [CategoryService],
})
export class CategoryModule {}
