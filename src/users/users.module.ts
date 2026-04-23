import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { ProfilsModule } from 'src/profils/profils.module';
import { AdminGuard } from 'src/common/guards/admin.guard';

@Module({
  imports: [ProfilsModule],
  controllers: [UsersController],
  providers: [UsersService,AdminGuard],
})
export class UsersModule {}