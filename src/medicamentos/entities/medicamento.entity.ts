import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('medicamentos')
export class Medicamento {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column({ nullable: true })
  dosis: string;

  @Column({ nullable: true })
  frecuencia: string;

  @Column({ nullable: true })
  observaciones: string;
}