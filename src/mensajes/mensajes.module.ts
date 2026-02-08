import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MensajeService } from './services/mensaje.service';
import { MensajesController } from './mensajes.controller';
import { Mensaje } from './entity/mensaje.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Mensaje])],
    controllers: [MensajesController],
    providers: [MensajeService],
})
export class MensajesModule {}
