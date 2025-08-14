import { ApiProperty } from '@nestjs/swagger';

export class Property {
  @ApiProperty({ description: 'Unique identifier of the property' })
  id: number;

  @ApiProperty({ description: 'Title of the property' })
  title: string;

  @ApiProperty({ description: 'Full address of the property' })
  address: string;

  @ApiProperty({ description: 'Price of the property' })
  price: number;

  @ApiProperty({ description: 'Number of bedrooms in the property' })
  bedrooms: number;
}
