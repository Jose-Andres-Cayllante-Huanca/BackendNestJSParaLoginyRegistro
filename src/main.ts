import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe()); //Aplica la validación de forma global a todas las rutas y controladores

  await app.listen(process.env.PORT ?? 3000);

}
bootstrap();
