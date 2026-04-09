import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  ParseIntPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { LibrosService } from './libros.service';
import { Libro } from './libro.entity';
import { CreateLibroDto } from './dto/create-libro.dto';
import { UpdateLibroDto } from './dto/update-libro.dto';

@ApiTags('libros')
@Controller('libros')
export class LibrosController {
  constructor(private readonly librosService: LibrosService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todos los libros' })
  @ApiResponse({ status: 200, description: 'Lista de libros', type: [Libro] })
  findAll(): Promise<Libro[]> {
    return this.librosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un libro por ID' })
  @ApiResponse({ status: 200, description: 'Libro encontrado', type: Libro })
  @ApiResponse({ status: 404, description: 'Libro no encontrado' })
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Libro> {
    return this.librosService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo libro' })
  @ApiResponse({ status: 201, description: 'Libro creado', type: Libro })
  create(@Body() libro: CreateLibroDto): Promise<Libro> {
    return this.librosService.create(libro);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar un libro' })
  @ApiResponse({ status: 200, description: 'Libro actualizado', type: Libro })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() libro: UpdateLibroDto,
  ): Promise<Libro> {
    return this.librosService.update(id, libro);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un libro' })
  @ApiResponse({ status: 200, description: 'Libro eliminado' })
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.librosService.remove(id);
  }
}