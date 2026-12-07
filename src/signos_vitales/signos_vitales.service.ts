import { Injectable } from '@nestjs/common';
import { CreateSignosVitaleDto } from './dto/create-signos_vitale.dto';
import { UpdateSignosVitaleDto } from './dto/update-signos_vitale.dto';

@Injectable()
export class SignosVitalesService {
  create(createSignosVitaleDto: CreateSignosVitaleDto) {
    return 'This action adds a new signosVitale';
  }

  findAll() {
    return `This action returns all signosVitales`;
  }

  findOne(id: number) {
    return `This action returns a #${id} signosVitale`;
  }

  update(id: number, updateSignosVitaleDto: UpdateSignosVitaleDto) {
    return `This action updates a #${id} signosVitale`;
  }

  remove(id: number) {
    return `This action removes a #${id} signosVitale`;
  }
}
