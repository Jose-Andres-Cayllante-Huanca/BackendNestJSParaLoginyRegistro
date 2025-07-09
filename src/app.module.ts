import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import * as dotenv from 'dotenv';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { RolesModule } from './roles/roles.module';
import { typeormConfig } from './config/typeorm.config';

dotenv.config(); // <-- cargar variables de entorno

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Disponible en todo el proyecto sin importar en qué módulo este
    }),
    // TypeOrmModule.forRootAsync({ // conexion a mysql
    //   imports: [ConfigModule],
    //   inject: [ConfigService],
    //   useFactory: (config: ConfigService) => ({
    //     type: 'mysql',
    //     host: config.get('DB_HOST'),
    //     port: +config.getOrThrow<number>('DB_PORT'),
    //     username: config.get('DB_USERNAME'),
    //     password: config.get('DB_PASSWORD'),
    //     database: config.get('DB_NAME'),
    //     entities: [__dirname + '/**/*.entity{.ts,.js}'],
    //     synchronize: true,
    //     //dropSchema: true //  BORRA TODAS LAS TABLAS
    //   }),
    // }),
    TypeOrmModule.forRootAsync({
      useFactory: typeormConfig,
      inject: [ConfigService]
    }),
    UsersModule,
    AuthModule,
    RolesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
