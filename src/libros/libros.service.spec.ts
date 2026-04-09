import { Test, TestingModule } from '@nestjs/testing';
import { LibrosController } from './libros.controller';
import { LibrosService } from './libros.service';

describe('LibrosController', () => {
  let controller: LibrosController;

  const mockLibrosService = {
    findAll: jest.fn().mockResolvedValue([]),
    findOne: jest.fn().mockResolvedValue({
      id: 1,
      titulo: 'Test',
      autor: 'Autor',
      fechaLeido: new Date(),
      comentarios: 'Comentario',
    }),
    create: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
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
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return an array of libros', async () => {
    expect(await controller.findAll()).toEqual([]);
  });
});