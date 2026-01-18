import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductModule } from 'src/product/product.module';
import { OrderItem } from './entities/order-item.entity';
import { Order } from './entities/order.entity';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { IsPositiveDecimalConstraint } from './validator/is-positive-decimal.validator';
import { IsValidProductIdAndSetPriceSubTotalConstraint } from './validator/is-valid-produt-id-and-set-price-subtotal.validator';
import { IsValidQuantityConstraint } from './validator/is-valid-quantity.validator';

@Module({
  imports: [TypeOrmModule.forFeature([Order, OrderItem]), ProductModule],
  controllers: [OrderController],
  providers: [
    OrderService,
    IsPositiveDecimalConstraint,
    IsValidProductIdAndSetPriceSubTotalConstraint,
    IsValidQuantityConstraint,
  ],
})
export class OrderModule {}
