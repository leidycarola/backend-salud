import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SignosVitalesService } from './signos_vitales.service';
import { SignosVitalesController } from './signos_vitales.controller';
import { SignoVital } from './entities/signos_vitale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SignoVital])],
  controllers: [SignosVitalesController],
  providers: [SignosVitalesService],
})
export class SignosVitalesModule {}