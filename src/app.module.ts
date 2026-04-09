import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LibrosModule } from './libros/libros.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'admin',
      database: 'librosdb',
      autoLoadEntities: true,
      synchronize: true, // Solo en desarrollo
    }),
    LibrosModule,
  ],
})
export class AppModule {}