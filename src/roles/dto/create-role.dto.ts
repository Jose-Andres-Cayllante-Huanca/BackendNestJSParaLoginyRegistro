import { IsNotEmpty, IsString } from "class-validator";

export class CreateRoleDto {

    @IsNotEmpty({message: 'El id no puede estar vacío'})
    @IsString({message: 'El id no es válido'})
    id: string;

    @IsNotEmpty({message: 'El nombre no puede estar vacío'})
    @IsString({message: 'El nombre no es válido'})
    name: string;
    
    @IsNotEmpty({message: 'La ruta no puede estar vacío'})
    @IsString({message: 'La ruta no es válida'})
    route: string;

}
