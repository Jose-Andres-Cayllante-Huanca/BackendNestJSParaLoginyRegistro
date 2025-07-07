import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { RegisterAuthDto } from './dto/register-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/users/entities/user.entity';
import { Repository } from 'typeorm';
import { LoginAuthDto } from './dto/login-auth.dto';
import { compare } from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { instanceToPlain } from 'class-transformer';

@Injectable()
export class AuthService {

  //injeccion de dependencias
  constructor( 
      //entidad user
      @InjectRepository(User) private usersRepository: Repository<User>,
      //JWT
      private jwtService: JwtService
  ){}

  //login de un usuario
  async login(loginAuthDto:LoginAuthDto){

    //destructuring
    const { email, password } =loginAuthDto;

    // devuelve un usuario si los datos coinciden con la base de datos
    const userFound = await this.usersRepository.findOneBy({email: email});

    if(!userFound){
      throw new HttpException('Ese correo electrónico no existe', HttpStatus.NOT_FOUND); // error 404 no encontrado
    }

    //comparar el password que el usuario ingresa con el password encriptado dentro la BD
    const isPasswordValid = await compare(password, userFound.password)

    if(!isPasswordValid){
      throw new HttpException('La contraseña es incorrecta', HttpStatus.FORBIDDEN); // error 403 Prohibido
    }
    
    //token de sesion
    const payload = { id: userFound.id , name: userFound.name}
    const token = this.jwtService.sign(payload)
    
    // Excluir password usando desestructuración
    const { password: _, ...userWithoutPassword } = userFound;

    const data = {
      user: userWithoutPassword,
      token: 'Bearer ' + token,
    };

    return instanceToPlain(data);

  }  

  //registro de un nuevo usuario
  async register(registerAuthDto: RegisterAuthDto) {

    //destructuring
    const { email, phone } = registerAuthDto;

    // devuelve un usuario si los datos coinciden con la base de datos
    const emailExist = await this.usersRepository.findOneBy({email: email});

    if(emailExist){
      throw new HttpException('Ese correo electrónico ya está registrado', HttpStatus.CONFLICT); // error 409
    }

    // devuelve un usuario si los datos coinciden con la base de datos
    const phoneExist = await this.usersRepository.findOneBy({phone: phone});

    if(phoneExist){
      throw new HttpException('Ese número de telefono ya está registrado', HttpStatus.CONFLICT); // error 409
    }

    const newUser = this.usersRepository.create(registerAuthDto);
    const userSaved = await this.usersRepository.save(newUser);

    const payload = { id: userSaved.id , name: userSaved.name}
    const token = this.jwtService.sign(payload)
    

    // Excluir password usando desestructuración
    const { password: _, ...userWithoutPassword } = userSaved;

    const data = {
      user: userWithoutPassword,
      token: 'Bearer ' + token,
    };

    return instanceToPlain(data);

  }

  //obtener todos los usuarios de la DB
  findAll() {
    return this.usersRepository.find()
  }

  findOne(id: number) {
    return `This action returns a #${id} auth`;
  }

  //actualizar datos a un usuario
  async update(id: number, updateAuthDto: UpdateAuthDto) {
    const userFound = await  this.usersRepository.findOneBy({id: id}); // busca por el campo id
    if(!userFound){
      throw new HttpException('El usuario no existe', HttpStatus.NOT_FOUND) // no encontrado
    }

    const updatedUser = Object.assign(userFound, updateAuthDto);
    const savedUser = await this.usersRepository.save(updatedUser);

    return instanceToPlain(savedUser); // convierte la entidad a objeto plano sin password
  }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }
}
