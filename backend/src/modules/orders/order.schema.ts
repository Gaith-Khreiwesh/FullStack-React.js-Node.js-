import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, HydratedDocument, Schema as MongooseSchema } from 'mongoose';

export type OrderDocument = HydratedDocument<Order>;

export enum OrderStatus {
  PENDING_PICKUP = 'PENDING_PICKUP',
  PICKUP_IN_PROGRESS = 'PICKUP_IN_PROGRESS',
  RECEIVED_AT_LAUNDRY = 'RECEIVED_AT_LAUNDRY',
  SORTED_AND_MEASURED = 'SORTED_AND_MEASURED',
  IN_WASHING = 'IN_WASHING',
  WASHED = 'WASHED',
  IN_DRYING = 'IN_DRYING',
  DRYED = 'DRYED',
  QUALITY_CHECK = 'QUALITY_CHECK',
  READY_FOR_DELIVERY = 'READY_FOR_DELIVERY',
  DELIVERY_IN_PROGRESS = 'DELIVERY_IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export enum OrderItemStatus {
  RECEIVED = 'RECEIVED',
  WASHING = 'WASHING',
  READY = 'READY',
  DELIVERED = 'DELIVERED',
}

export enum PaymentMethod {
  CASH_ON_DELIVERY = 'CASH_ON_DELIVERY',
  CASH_AT_COUNTER = 'CASH_AT_COUNTER',
}

export enum PaymentStatus {
  UNPAID = 'UNPAID',
  PAID = 'PAID',
}

@Schema({ _id: false })
export class OrderAddress {
  @Prop({ type: String, required: true })
  addressText: string;

  @Prop({ type: Number })
  latitude?: number;

  @Prop({ type: Number })
  longitude?: number;
}

export const OrderAddressSchema = SchemaFactory.createForClass(OrderAddress);

@Schema({ _id: false })
export class ItemDimensions {
  @Prop({ type: Number, required: true })
  length: number;

  @Prop({ type: Number, required: true })
  width: number;

  @Prop({ type: Number, required: true })
  totalArea: number;
}

export const ItemDimensionsSchema = SchemaFactory.createForClass(ItemDimensions);

@Schema({ _id: false })
export class OrderItem {
  @Prop({ type: String, required: true })
  itemCode: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Service', required: true })
  serviceId: MongooseSchema.Types.ObjectId;

  @Prop({ type: ItemDimensionsSchema, required: true })
  dimensions: ItemDimensions;

  @Prop({ type: Number, required: true })
  price: number;

  @Prop({
    type: String,
    enum: Object.values(OrderItemStatus),
    required: true,
  })
  itemStatus: OrderItemStatus;

  @Prop({ type: String })
  notes?: string;
}

export const OrderItemSchema = SchemaFactory.createForClass(OrderItem);

@Schema({ _id: false })
export class Financials {
  @Prop({ type: Number, required: true })
  subtotal: number;

  @Prop({ type: Number, default: 0 })
  discount: number;

  @Prop({ type: Number, default: 0 })
  deliveryFee: number;

  @Prop({ type: Number, required: true })
  totalAmount: number;

  @Prop({
    type: String,
    enum: Object.values(PaymentMethod),
    default: PaymentMethod.CASH_ON_DELIVERY,
  })
  paymentMethod: PaymentMethod;

  @Prop({
    type: String,
    enum: Object.values(PaymentStatus),
    default: PaymentStatus.UNPAID,
  })
  paymentStatus: PaymentStatus;
}

export const FinancialsSchema = SchemaFactory.createForClass(Financials);

@Schema({ timestamps: true, collection: 'orders' })
export class Order extends Document {
  @Prop({ type: String, required: true, unique: true })
  orderNumber: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
  customerId: MongooseSchema.Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User' })
  driverId?: MongooseSchema.Types.ObjectId;

  @Prop({ type: OrderAddressSchema, required: true })
  pickupAddress: OrderAddress;

  @Prop({ type: OrderAddressSchema, required: true })
  deliveryAddress: OrderAddress;

  @Prop({
    type: String,
    enum: Object.values(OrderStatus),
    default: OrderStatus.PENDING_PICKUP,
  })
  status: OrderStatus;

  @Prop({ type: [OrderItemSchema], default: [] })
  items: OrderItem[];

  @Prop({ type: FinancialsSchema, required: true })
  financials: Financials;

  @Prop({ type: Date })
  pickupDate?: Date;

  @Prop({ type: Date })
  deliveryDate?: Date;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
