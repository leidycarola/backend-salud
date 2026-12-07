import { Module } from '@nestjs/common';
import { SignosVitalesService } from './signos_vitales.service';
import { SignosVitalesController } from './signos_vitales.controller';

@Module({
  controllers: [SignosVitalesController],
  providers: [SignosVitalesService],
})
export class SignosVitalesModule {}
