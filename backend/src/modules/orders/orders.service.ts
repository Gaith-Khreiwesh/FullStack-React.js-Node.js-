import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order, OrderDocument } from './order.schema';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

@Injectable()
export class OrdersService {
  constructor(@InjectModel(Order.name) private orderModel: Model<OrderDocument>) {}

  async create(createOrderDto: CreateOrderDto): Promise<Order> {
    // Generate orderNumber if not provided
    let orderNumber = createOrderDto.orderNumber;
    if (!orderNumber) {
      const count = await this.orderModel.countDocuments().exec();
      orderNumber = `ORD-${1001 + count}`;
    }

    // Process items and assign itemCode if not provided
    const items = (createOrderDto.items || []).map((item, index) => {
      const itemCode = item.itemCode || `QR-${orderNumber}-${index + 1}`;
      return {
        ...item,
        itemCode,
      };
    });

    const created = new this.orderModel({
      ...createOrderDto,
      orderNumber,
      items,
    });
    return created.save();
  }

  async findAll(): Promise<Order[]> {
    return this.orderModel
      .find()
      .populate('customerId')
      .populate('driverId')
      .populate('items.serviceId')
      .exec();
  }

  async findOne(id: string): Promise<Order> {
    const order = await this.orderModel
      .findById(id)
      .populate('customerId')
      .populate('driverId')
      .populate('items.serviceId')
      .exec();
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    return order;
  }

  async update(id: string, updateOrderDto: UpdateOrderDto): Promise<Order> {
    const updated = await this.orderModel
      .findByIdAndUpdate(id, updateOrderDto, { new: true })
      .populate('customerId')
      .populate('driverId')
      .populate('items.serviceId')
      .exec();
    if (!updated) {
      throw new NotFoundException('Order not found');
    }
    return updated;
  }

  async remove(id: string): Promise<Order> {
    const deleted = await this.orderModel.findByIdAndDelete(id).exec();
    if (!deleted) {
      throw new NotFoundException('Order not found');
    }
    return deleted;
  }
}
