import { IsNumber, IsOptional, IsString } from 'class-validator';

export class RemoveStockDto {
  @IsNumber()
  quantity: number;

  @IsOptional()
  @IsString()
  notes?: string;
}