import { IsString, IsEnum, IsNumber, IsBoolean, IsOptional, Min } from 'class-validator';
import { ServiceUnit } from '../service.schema';

export class UpdateServiceDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsEnum(ServiceUnit)
  @IsOptional()
  unit?: ServiceUnit;

  @IsNumber()
  @IsOptional()
  @Min(0)
  pricePerUnit?: number;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
