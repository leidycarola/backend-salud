import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { CitasService } from './citas.service';

@Controller('citas')
export class CitasController {
  constructor(private readonly citasService: CitasService) {}

  @Post()
  async crearCita(@Body() body: { especialidad: string; fecha: string; hora: string; doctor: string; userId: number }) {
    return await this.citasService.crearCita(body);
  }

  @Get('usuario/:userId')
  async obtenerCitasPorUsuario(@Param('userId') userId: string) {
    return await this.citasService.obtenerCitasPorUsuario(Number(userId));
  }

  @Get()
  async obtenerTodas() {
    return await this.citasService.obtenerTodasLasCitas();
  }
}