import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('citas')
export class Cita {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  especialidad: string;

  @Column()
  fecha: string;

  @Column()
  hora: string;

  @Column()
  doctor: string;

  @Column()
  userId: number;

  @CreateDateColumn()
  created_at: Date;
}