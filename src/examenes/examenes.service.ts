import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Examen } from './entities/examene.entity';

@Injectable()
export class ExamenesService {
  constructor(
    @InjectRepository(Examen)
    private readonly examenRepo: Repository<Examen>,
  ) {}

  create(data: Partial<Examen>) {
    const nuevo = this.examenRepo.create(data);
    return this.examenRepo.save(nuevo);
  }

  findAll() {
    return this.examenRepo.find();
  }

  findOne(id: number) {
    return this.examenRepo.findOneBy({ id });
  }

  update(id: number, data: Partial<Examen>) {
    return this.examenRepo.update(id, data);
  }

  remove(id: number) {
    return this.examenRepo.delete(id);
  }
}