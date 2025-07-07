import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe());

  const config = app.get(ConfigService); // 💡 Accede al .env
  const port = config.get<number>('PORT') ?? 3000;
  const host = config.get<string>('HOST') ?? 'localhost';

  await app.listen(port, host);

  console.log(`App corriendo en http://${host}:${port}`);
}
bootstrap();
