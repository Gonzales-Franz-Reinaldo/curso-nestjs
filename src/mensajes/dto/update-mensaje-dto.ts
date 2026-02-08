import { IsOptional, IsString } from 'class-validator';
export class UpdateMensajeDto {
    @IsString()
    @IsOptional()
    readonly nick?: string;

    @IsString()
    @IsOptional()
    readonly mensaje?: string;
}
