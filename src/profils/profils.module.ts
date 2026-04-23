import { Module } from '@nestjs/common';
import { ProfilsService } from './profils.service';

@Module({
  providers: [ProfilsService],
  exports: [ProfilsService]
})
export class ProfilsModule {}