import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { RegisterAuthDto } from './dto/register-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/users/entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AuthService {

  constructor( //injeccion de dependencias
      @InjectRepository(User) private usersRepository: Repository<User>
    ){}

  async register(registerAuthDto: RegisterAuthDto) {

    //destructuring
    const { email, phone } = registerAuthDto

    // devuelve un usuario si los datos coinciden con la base de datos
    const emailExist = await this.usersRepository.findOneBy({email: email})

    if(emailExist){
      throw new HttpException('Ese correo electrónico ya está registrado', HttpStatus.CONFLICT) // error 409
    }

    // devuelve un usuario si los datos coinciden con la base de datos
    const phoneExist = await this.usersRepository.findOneBy({phone: phone})

    if(phoneExist){
      throw new HttpException('Ese número de telefono ya está registrado', HttpStatus.CONFLICT) // error 409
    }

    const newUser = this.usersRepository.create(registerAuthDto);
    return this.usersRepository.save(newUser);

  }

  findAll() {
    return `This action returns all auth`;
  }

  findOne(id: number) {
    return `This action returns a #${id} auth`;
  }

  update(id: number, updateAuthDto: UpdateAuthDto) {
    return `This action updates a #${id} auth`;
  }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }
}
