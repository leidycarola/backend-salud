import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cita } from './entities/cita.entity';

@Injectable()
export class CitasService {
  constructor(
    @InjectRepository(Cita)
    private readonly citaRepo: Repository<Cita>,
  ) {}

  async crearCita(data: Partial<Cita>) {
    const nueva = this.citaRepo.create(data);
    return await this.citaRepo.save(nueva);
  }

  async obtenerCitasPorUsuario(userId: number) {
    return await this.citaRepo.find({
      where: { userId } as any,
    });
  }

  async obtenerTodasLasCitas() {
    return await this.citaRepo.find();
  }
}