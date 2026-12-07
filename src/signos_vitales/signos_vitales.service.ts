import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SignoVital } from './entities/signos_vitale.entity';

@Injectable()
export class SignosVitalesService {
  constructor(
    @InjectRepository(SignoVital)
    private readonly signoVitalRepo: Repository<SignoVital>,
  ) {}

  create(data: Partial<SignoVital>) {
    const nuevo = this.signoVitalRepo.create(data);
    return this.signoVitalRepo.save(nuevo);
  }

  findAll() {
    return this.signoVitalRepo.find();
  }

  findOne(id: number) {
    return this.signoVitalRepo.findOneBy({ id });
  }

  update(id: number, data: Partial<SignoVital>) {
    return this.signoVitalRepo.update(id, data);
  }

  remove(id: number) {
    return this.signoVitalRepo.delete(id);
  }
}