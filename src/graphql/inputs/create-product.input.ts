import { InputType, Field, Float, ID } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

@InputType()
export class CreateProductInput {
  @IsString()
  @IsNotEmpty()
  @Field()
  name: string;

  @Type(() => Number)
  @IsNumber()
  @Min(0)
  @Field(() => Float)
  price: number;

  @Type(() => Number)
  @IsNumber()
  @Min(0)
  @Field(() => ID)
  categoryId: number;
}
