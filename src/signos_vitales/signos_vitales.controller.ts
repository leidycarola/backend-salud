import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SignosVitalesService } from './signos_vitales.service';
import { CreateSignosVitaleDto } from './dto/create-signos_vitale.dto';
import { UpdateSignosVitaleDto } from './dto/update-signos_vitale.dto';

@Controller('signos-vitales')
export class SignosVitalesController {
  constructor(private readonly signosVitalesService: SignosVitalesService) {}

  @Post()
  create(@Body() createSignosVitaleDto: CreateSignosVitaleDto) {
    return this.signosVitalesService.create(createSignosVitaleDto);
  }

  @Get()
  findAll() {
    return this.signosVitalesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.signosVitalesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSignosVitaleDto: UpdateSignosVitaleDto) {
    return this.signosVitalesService.update(+id, updateSignosVitaleDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.signosVitalesService.remove(+id);
  }
}
