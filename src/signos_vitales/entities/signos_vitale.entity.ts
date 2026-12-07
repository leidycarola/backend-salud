import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('signos_vitales')
export class SignoVital {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  usuarioId: number;

  @Column({ type: 'varchar', length: 30, nullable: true })
  presionArterial: string;

  @Column({ type: 'int', nullable: true })
  frecuenciaCardiaca: number;

  @Column({ type: 'decimal', precision: 4, scale: 1, nullable: true })
  temperatura: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  peso: number;

  @Column({ type: 'text', nullable: true })
  observaciones: string;

  @CreateDateColumn()
  fechaRegistro: Date;
}