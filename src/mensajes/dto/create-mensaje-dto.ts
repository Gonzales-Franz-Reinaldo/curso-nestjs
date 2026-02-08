import { IsNotEmpty, IsString } from "class-validator";

export class CreateMensajeDto {
    @IsString()
    @IsNotEmpty({ message: 'El campo nick es obligatorio' })
    readonly nick: string;

    @IsString()
    @IsNotEmpty({ message: 'El campo mensaje es obligatorio' })
    readonly mensaje: string;
}
