import {
  IsDateString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateReceiptDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  receiptId?: string;

  @IsDateString()
  issuedAt: string;

  @IsString()
  @IsNotEmpty()
  name: string;

  @Type(() => Number)
  @IsNumber()
  @Min(0)
  price: number;
}
