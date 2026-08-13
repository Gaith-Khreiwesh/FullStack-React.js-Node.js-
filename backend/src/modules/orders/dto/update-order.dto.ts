import { IsString, IsEnum, IsOptional, IsArray, ValidateNested, IsDateString } from 'class-validator';
import { Type } from 'class-transformer';
import { OrderStatus } from '../order.schema';
import { OrderAddressDto, OrderItemDto, FinancialsDto } from './create-order.dto';

export class UpdateOrderDto {
  @IsString()
  @IsOptional()
  driverId?: string;

  @ValidateNested()
  @Type(() => OrderAddressDto)
  @IsOptional()
  pickupAddress?: OrderAddressDto;

  @ValidateNested()
  @Type(() => OrderAddressDto)
  @IsOptional()
  deliveryAddress?: OrderAddressDto;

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
  @IsOptional()
  financials?: FinancialsDto;

  @IsDateString()
  @IsOptional()
  pickupDate?: string;

  @IsDateString()
  @IsOptional()
  deliveryDate?: string;
}
