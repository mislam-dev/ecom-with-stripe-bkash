import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PaginationDto } from 'src/pagination/pagination.dto';
import { Repository } from 'typeorm';
import { CreateOrderDto } from './dto/create-order.dto';
import { Order, OrderStatus } from './entities/order.entity';

type User = {
  sub: string;
};

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
  ) {}

  async create(createOrderDto: CreateOrderDto, user: User): Promise<Order> {
    const totalAmount = createOrderDto.items.reduce((acc, item) => {
      return acc + Number(item.price) * item.quantity;
    }, 0);

    const order = this.orderRepository.create({
      user_id: user.sub,
      total_amount: totalAmount,
      items: createOrderDto.items,
    });

    return await this.orderRepository.save(order);
  }

  async findAll({
    pagination,
    user,
  }: {
    user: User;
    pagination: PaginationDto;
  }) {
    const { limit = 10, offset = 0 } = pagination;
    const [results, total] = await this.orderRepository.findAndCount({
      relations: ['items'],
      skip: offset,
      take: limit,
      where: {
        user_id: user.sub,
      },
    });

    return {
      total,
      limit,
      offset,
      results,
    };
  }

  async findOne(id: string, user: User): Promise<Order> {
    const order = await this.orderRepository.findOne({
      where: { id, user_id: user.sub },
      relations: ['items'],
    });
    if (!order) throw new NotFoundException(`Order #${id} not found`);
    return order;
  }

  async update(id: string, status: OrderStatus) {
    const order = await this.orderRepository.findOneBy({ id });
    if (!order) throw new NotFoundException(`Order #${id} not found`);
    order.status = status;

    return this.orderRepository.save(order);
  }
}
