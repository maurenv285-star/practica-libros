import { Test, TestingModule } from '@nestjs/testing';
import { LibrosController } from './libros.controller';
import { LibrosService } from './libros.service';
import { Libro } from './libro.entity';

describe('LibrosController', () => {
  let controller: LibrosController;
  let service: LibrosService;

  const mockLibrosService = {
    findAll: jest.fn().mockResolvedValue([]),
    findOne: jest.fn().mockImplementation((id: number) =>
      Promise.resolve({
        id,
        titulo: 'Cien años de soledad',
        autor: 'Gabriel García Márquez',
        fechaLeido: new Date(),
        comentarios: 'Excelente libro',
      } as Libro),
    ),
    create: jest.fn().mockImplementation((dto) =>
      Promise.resolve({
        id: 1,
        ...dto,
        fechaLeido: new Date(dto.fechaLeido),
      }),
    ),
    update: jest.fn().mockImplementation((id: number, dto) =>
      Promise.resolve({
        id,
        ...dto,
        fechaLeido: dto.fechaLeido
          ? new Date(dto.fechaLeido)
          : new Date(),
      }),
    ),
    remove: jest.fn().mockResolvedValue(undefined),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LibrosController],
      providers: [
        {
          provide: LibrosService,
          useValue: mockLibrosService,
        },
      ],
    }).compile();

    controller = module.get<LibrosController>(LibrosController);
    service = module.get<LibrosService>(LibrosService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return an array of libros', async () => {
    const result = await controller.findAll();
    expect(result).toEqual([]);
    expect(service.findAll).toHaveBeenCalled();
  });

  it('should return a libro by id', async () => {
    const result = await controller.findOne(1);
    expect(result.id).toBe(1);
    expect(service.findOne).toHaveBeenCalledWith(1);
  });
});