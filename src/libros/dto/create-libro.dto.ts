import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsDateString, IsOptional } from 'class-validator';

export class CreateLibroDto {
  @ApiProperty({ example: 'Cien años de soledad' })
  @IsString()
  titulo: string;

  @ApiProperty({ example: 'Gabriel García Márquez' })
  @IsString()
  autor: string;

  @ApiProperty({ example: '2025-03-15' })
  @IsDateString()
  fechaLeido: string;

  @ApiProperty({
    example: 'Libro muy interesante',
    required: false,
  })
  @IsOptional()
  @IsString()
  comentarios?: string;
}