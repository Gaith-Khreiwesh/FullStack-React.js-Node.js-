import { IsString, IsNotEmpty, IsEnum, IsNumber, IsBoolean, IsOptional, Min } from 'class-validator';
import { ServiceUnit } from '../service.schema';

export class CreateServiceDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEnum(ServiceUnit)
  @IsNotEmpty()
  unit: ServiceUnit;

  @IsNumber()
  @Min(0)
  pricePerUnit: number;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
