import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseIntPipe, Put } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterAuthDto } from './dto/register-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { LoginAuthDto } from './dto/login-auth.dto';
import { JwtAuthGuard } from './jwt/jwt-auth.guard';
import { HasRoles } from './jwt/has-roles';
import { JwtRole } from './jwt/jwt-role';
import { JwtRolesGuard } from './jwt/jwt-roles.guard';

@Controller('auth')
export class AuthController {

  constructor(private readonly authService: AuthService) {} // injeccion de dependencias

  @Post('login') //http://localhost:3000/auth/login
  login(@Body() loginAuthDto: LoginAuthDto) {
    return this.authService.login(loginAuthDto);
  }

  @Post('register') //http://localhost:3000/auth/register
  register(@Body() registerAuthDto: RegisterAuthDto) {
    return this.authService.register(registerAuthDto);
  }

  @HasRoles(JwtRole.ADMIN)
  @UseGuards(JwtAuthGuard,JwtRolesGuard)
  @Get('findallusers') //http://localhost:3000/auth/findallusers
  findAll() {
    return this.authService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.authService.findOne(+id);
  }

  @HasRoles(JwtRole.CLIENT, JwtRole.ADMIN)
  @UseGuards(JwtAuthGuard,JwtRolesGuard)
  @Patch(':id') //http://localhost:3000/auth/:id
  update(@Param('id', ParseIntPipe) id: number, @Body() updateAuthDto: UpdateAuthDto) {
    return this.authService.update(id, updateAuthDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.authService.remove(+id);
  }
}
