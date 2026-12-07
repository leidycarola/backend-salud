import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExamenesService } from './examenes.service';
import { ExamenesController } from './examenes.controller';
import { Examen } from './entities/examene.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Examen])],
  controllers: [ExamenesController],
  providers: [ExamenesService],
})
export class ExamenesModule {}
