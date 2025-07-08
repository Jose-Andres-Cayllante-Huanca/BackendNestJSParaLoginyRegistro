import { Injectable, ExecutionContext, UnauthorizedException, Logger } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TokenExpiredError } from 'jsonwebtoken';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  private readonly logger = new Logger(JwtAuthGuard.name); // Nombre del contexto (AuthGuard)

  handleRequest(err: any, user: any, info: any, context: ExecutionContext) {
    if (err || !user) {
      if (info instanceof TokenExpiredError) {
        this.logger.error('El token ha expirado'); // Aparece como ERROR [JwtAuthGuard]
        throw new UnauthorizedException('El token ha expirado');
      }

      this.logger.error(info?.message || 'No auth token'); // Mensaje de error genérico
      throw err || new UnauthorizedException('Token inválido o no proporcionado');
    }

    return user;
  }
}

