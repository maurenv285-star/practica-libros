import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class Libro {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'Cien años de soledad' })
  @Column()
  titulo: string;

  @ApiProperty({ example: 'Gabriel García Márquez' })
  @Column()
  autor: string;

  @ApiProperty({ example: '2025-03-15' })
  @Column({ type: 'date' })
  fechaLeido: Date;

  @ApiProperty({
    example: 'Libro muy interesante',
    required: false,
    nullable: true,
  })
  @Column({ nullable: true })
  comentarios?: string;
}