import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Libro } from './libro.entity';
import { CreateLibroDto } from './dto/create-libro.dto';
import { UpdateLibroDto } from './dto/update-libro.dto';

@Injectable()
export class LibrosService {
  constructor(
    @InjectRepository(Libro)
    private readonly librosRepo: Repository<Libro>,
  ) {}

  findAll(): Promise<Libro[]> {
    return this.librosRepo.find();
  }

  async findOne(id: number): Promise<Libro> {
    const libro = await this.librosRepo.findOneBy({ id });
    if (!libro) {
      throw new NotFoundException(`Libro con ID ${id} no encontrado`);
    }
    return libro;
  }

  async create(createLibroDto: CreateLibroDto): Promise<Libro> {
    const nuevo = this.librosRepo.create({
      ...createLibroDto,
      fechaLeido: new Date(createLibroDto.fechaLeido),
    });
    return this.librosRepo.save(nuevo);
  }

  async update(id: number, updateLibroDto: UpdateLibroDto): Promise<Libro> {
    const libro = await this.findOne(id);

    const actualizado = this.librosRepo.merge(libro, {
      ...updateLibroDto,
      fechaLeido: updateLibroDto.fechaLeido
        ? new Date(updateLibroDto.fechaLeido)
        : libro.fechaLeido,
    });

    return this.librosRepo.save(actualizado);
  }

  async remove(id: number): Promise<void> {
    const libro = await this.findOne(id);
    await this.librosRepo.remove(libro);
  }
}
