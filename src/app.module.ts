import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/entities/user.entity';
import { Cita } from './citas/entities/cita.entity';
import { Examen } from './examenes/entities/examene.entity';
import { Medicamento } from './medicamentos/entities/medicamento.entity';
import { SignoVital } from './signos_vitales/entities/signos_vitale.entity';
import { AuthModule } from './auth/auth.module';
import { CitasModule } from './citas/citas.module';
import { ExamenesModule } from './examenes/examenes.module';
import { MedicamentosModule } from './medicamentos/medicamentos.module';
import { SignosVitalesModule } from './signos_vitales/signos_vitales.module';
import { UsersService } from './users/users.service';
import { UsersController } from './users/users.controller';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT || '5432', 10),
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME || 'postgres',
      entities: [User, Cita, Examen, Medicamento, SignoVital],
      synchronize: true,
      ssl: {
        rejectUnauthorized: false,
      },
    }),
    AuthModule,
    CitasModule,
    ExamenesModule,
    MedicamentosModule,
    SignosVitalesModule,
    UsersModule,
  ],
  controllers: [UsersController],
  providers: [UsersService],
})
export class AppModule {}