import { IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePropertyDto {
  @ApiProperty({
    description: 'The name of the property',
    example: 'Beach House',
  })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({
    description: 'A description of the property',
    example: 'Beautiful beachfront property with ocean views',
  })
  @IsNotEmpty()
  @IsString()
  description: string;

  @ApiProperty({
    description: 'Age of the property in years',
    example: 5,
  })
  @IsNotEmpty()
  @IsNumber()
  age: number;
}