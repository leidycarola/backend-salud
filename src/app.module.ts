import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/entities/user.entity';
import { Cita } from './citas/entities/cita.entity'; // <--- 1. Importar la entidad Cita
import { AuthModule } from './auth/auth.module';
import { CitasModule } from './citas/citas.module'; // <--- 2. Importar el módulo CitasModule
import { ExamenesModule } from './examenes/examenes.module';
import { MedicamentosModule } from './medicamentos/medicamentos.module';
import { SignosVitalesModule } from './signos_vitales/signos_vitales.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '123456',
      database: 'salud_bienestar',
      entities: [User, Cita], // <--- 3. Agregar Cita aquí junto a User
      synchronize: true,
    }),
    AuthModule,
    CitasModule,
    ExamenesModule,
    MedicamentosModule,
    SignosVitalesModule, // <--- 4. Agregar CitasModule aquí debajo de AuthModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}