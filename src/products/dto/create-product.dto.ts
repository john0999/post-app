import { IsNotEmpty, IsString, IsNumber, IsPositive, IsOptional, IsInt } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsNumber()
  @IsPositive()
  price: number;

  @IsInt()
  @IsPositive()
  @IsOptional()
  stock?: number;

  @IsInt()
  @IsOptional()
  categoryId?: number;
}