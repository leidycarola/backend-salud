import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('examenes')
export class Examen {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  usuarioId: number;

  @Column({ type: 'varchar', length: 150 })
  nombreExamen: string;

  @Column({ type: 'varchar', length: 120, nullable: true })
  laboratorio: string;

  @Column({ type: 'text', nullable: true })
  resultado: string;

  @Column({ type: 'varchar', length: 40, default: 'Pendiente' })
  estado: string;

  @Column({ type: 'date', nullable: true })
  fechaExamen: string;

  @CreateDateColumn()
  creadoEn: Date;
}