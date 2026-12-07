import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cita } from './entities/cita.entity';

@Injectable()
export class CitasService {
  constructor(
    @InjectRepository(Cita)
    private citaRepository: Repository<Cita>,
  ) {}

  async crearCita(data: { especialidad: string; fecha: string; hora: string; doctor: string; userId: number }) {
    const nuevaCita = this.citaRepository.create(data);
    return await this.citaRepository.save(nuevaCita);
  }

  async obtenerCitasPorUsuario(userId: number) {
    return await this.citaRepository.find({ where: { userId } });
  }

  async obtenerTodasLasCitas() {
    return await this.citaRepository.find();
  }
}