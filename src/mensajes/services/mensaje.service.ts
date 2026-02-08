import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Mensaje } from '../entity/mensaje.entity';
import { Repository } from 'typeorm';
import { CreateMensajeDto } from '../dto/create-mensaje-dto';
import { UpdateMensajeDto } from '../dto/update-mensaje-dto';

@Injectable()
export class MensajeService {
    constructor(
        @InjectRepository(Mensaje)
        private mensajeRepository: Repository<Mensaje>,
    ) { }

    async create(createMensajeDto: CreateMensajeDto): Promise<Mensaje> {
        const newMensaje = this.mensajeRepository.create(createMensajeDto);
        return this.mensajeRepository.save(newMensaje);
    }

    async findAll(): Promise<Mensaje[]> {
        return this.mensajeRepository.find();
    }

    async findOne(id: number): Promise<Mensaje> {
        const mensaje = await this.mensajeRepository.findOneBy({id});
        if (!mensaje) {
            throw new NotFoundException(`Mensaje with ID ${id} not found`);
        }
        return mensaje;
    }

    async update(id: number, updateMensajeDto: UpdateMensajeDto): Promise<Mensaje> {
        const mensaje = await this.findOne(id);
        Object.assign(mensaje, updateMensajeDto);
        return this.mensajeRepository.save(mensaje);
    }

    async remove(id: number): Promise<void> {
        const mensaje = await this.findOne(id);
        await this.mensajeRepository.remove(mensaje);
    }
}
