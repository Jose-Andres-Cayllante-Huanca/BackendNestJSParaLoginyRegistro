import { IsEmail, IsNotEmpty, IsPhoneNumber, IsString, MinLength } from "class-validator";

export class RegisterAuthDto {

    @IsNotEmpty({message: 'El nombre no puede estar vacío'})
    @IsString({message: 'El nombre no es válido'})
    name: string;

    @IsNotEmpty({message: 'El apellido no puede estar vacío'})
    @IsString({message: 'El apellido no es válido'})
    lastname: string;
    
    @IsNotEmpty({message: 'El correo no puede estar vacío'})
    @IsString()
    @IsEmail({}, { message: 'El correo no es válido'})
    email: string;
    
    @IsNotEmpty({message: 'El número telefonico no puede estar vacío'})
    @IsString()
    @IsPhoneNumber('BO', { message: 'El número de teléfono no es válido para Bolivia' })
    phone: string;
    
    @IsNotEmpty({message: 'El password no puede estar vacío'})
    @IsString()
    @MinLength(6, { message: 'La contraseña debe tener mínimo 6 caracteres' })
    password: string;

    
    rolesIds: string[]; //recibe los roles que se agregaran al registrar el usuario
    
}
