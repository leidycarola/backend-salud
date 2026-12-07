import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Medicamento } from './entities/medicamento.entity';

@Injectable()
export class MedicamentosService {
  constructor(
    @InjectRepository(Medicamento)
    private readonly medicamentoRepo: Repository<Medicamento>,
  ) {}

  create(data: Partial<Medicamento>) {
    const nuevo = this.medicamentoRepo.create(data);
    return this.medicamentoRepo.save(nuevo);
  }

  findAll() {
    return this.medicamentoRepo.find();
  }

  findOne(id: number) {
    return this.medicamentoRepo.findOneBy({ id });
  }

  update(id: number, data: Partial<Medicamento>) {
    return this.medicamentoRepo.update(id, data);
  }

  remove(id: number) {
    return this.medicamentoRepo.delete(id);
  }
}