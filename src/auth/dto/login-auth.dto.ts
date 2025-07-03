import { IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator";

export class LoginAuthDto{

    @IsNotEmpty({message: 'El correo no puede estar vacio'})
    @IsString()
    @IsEmail({}, { message: 'El correo no es válido'})
    email: string;

    @IsNotEmpty({message: 'El password no puede estar vacio'})
    @IsString()
    @MinLength(6, { message: 'La contraseña debe tener mínimo 6 caracteres' })
    password: string;

}