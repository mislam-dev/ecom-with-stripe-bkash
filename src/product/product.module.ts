import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoryModule } from 'src/category/category.module';
import { Product } from './entities/product.entity';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';
import { IsCategoryIdValidConstraint } from './validator/is-category-id-valid.validator';
import { IsSkuUniqueConstraint } from './validator/is-sku-unique.validator';

@Module({
  imports: [CategoryModule, TypeOrmModule.forFeature([Product])],
  controllers: [ProductController],
  providers: [
    ProductService,
    IsSkuUniqueConstraint,
    IsCategoryIdValidConstraint,
  ],
  exports: [ProductService],
})
export class ProductModule {}
