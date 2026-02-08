import {
    Controller,
    Body,
    Delete,
    Get,
    Param,
    Post,
    Put,
    ParseIntPipe,
    HttpCode,
    HttpStatus,
} from '@nestjs/common';
import { CreateMensajeDto } from './dto/create-mensaje-dto';
import { UpdateMensajeDto } from './dto/update-mensaje-dto';
import { MensajeService } from './services/mensaje.service';
import { Mensaje } from './entity/mensaje.entity';

@Controller('mensajes')
export class MensajesController {

    constructor(private readonly mensajeService: MensajeService) { }
    @Post()
    async create(@Body() createMensajeDto: CreateMensajeDto): Promise<Mensaje> {
        return this.mensajeService.create(createMensajeDto);
    }

    @Get()
    async findAll(): Promise<Mensaje[]> {
        return this.mensajeService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id', ParseIntPipe) id: number): Promise<Mensaje> {
        return this.mensajeService.findOne(id);
    }

    @Put(':id')
    async update(@Param('id', ParseIntPipe) id: number, @Body() updateMensajeDto: UpdateMensajeDto): Promise<Mensaje> {
        return this.mensajeService.update(id, updateMensajeDto);
    }



    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
        return this.mensajeService.remove(id);
    }

}
