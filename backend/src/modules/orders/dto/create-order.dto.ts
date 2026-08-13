import { IsString, IsNotEmpty, IsEnum, IsOptional, IsArray, ValidateNested, IsNumber, IsDateString, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { OrderStatus, OrderItemStatus, PaymentMethod, PaymentStatus } from '../order.schema';

export class OrderAddressDto {
  @IsString()
  @IsNotEmpty()
  addressText: string;

  @IsNumber()
  @IsOptional()
  latitude?: number;

  @IsNumber()
  @IsOptional()
  longitude?: number;
}

export class ItemDimensionsDto {
  @IsNumber()
  @Min(0)
  length: number;

  @IsNumber()
  @Min(0)
  width: number;

  @IsNumber()
  @Min(0)
  totalArea: number;
}

export class OrderItemDto {
  @IsString()
  @IsNotEmpty()
  itemCode: string;

  @IsString()
  @IsNotEmpty()
  serviceId: string;

  @ValidateNested()
  @Type(() => ItemDimensionsDto)
  dimensions: ItemDimensionsDto;

  @IsNumber()
  @Min(0)
  price: number;

  @IsEnum(OrderItemStatus)
  itemStatus: OrderItemStatus;

  @IsString()
  @IsOptional()
  notes?: string;
}

export class FinancialsDto {
  @IsNumber()
  @Min(0)
  subtotal: number;

  @IsNumber()
  @IsOptional()
  @Min(0)
  discount?: number;

  @IsNumber()
  @IsOptional()
  @Min(0)
  deliveryFee?: number;

  @IsNumber()
  @Min(0)
  totalAmount: number;

  @IsEnum(PaymentMethod)
  @IsOptional()
  paymentMethod?: PaymentMethod;

  @IsEnum(PaymentStatus)
  @IsOptional()
  paymentStatus?: PaymentStatus;
}

export class CreateOrderDto {
  @IsString()
  @IsOptional()
  orderNumber?: string; // Can be auto-generated, but allow passing during testing / manual creation

  @IsString()
  @IsNotEmpty()
  customerId: string;

  @IsString()
  @IsOptional()
  driverId?: string;

  @ValidateNested()
  @Type(() => OrderAddressDto)
  pickupAddress: OrderAddressDto;

  @ValidateNested()
  @Type(() => OrderAddressDto)
  deliveryAddress: OrderAddressDto;

  @IsEnum(OrderStatus)
  @IsOptional()
  status?: OrderStatus;

  @IsArray()
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items?: OrderItemDto[];

  @ValidateNested()
  @Type(() => FinancialsDto)
  financials: FinancialsDto;

  @IsDateString()
  @IsOptional()
  pickupDate?: string;

  @IsDateString()
  @IsOptional()
  deliveryDate?: string;
}
