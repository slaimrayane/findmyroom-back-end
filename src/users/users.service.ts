import {
    Injectable,
    NotFoundException,
    BadRequestException,
  } from '@nestjs/common';
  import { getSupabaseClient } from '../config/supabase.config';
  import { CreateUserDto } from './dto/create-user.dto';
  import { UpdateUserDto } from './dto/update-user.dto';
  import { ProfilsService } from 'src/profils/profils.service';
  import { CreateProfilDto } from 'src/profils/dto/create-profil.dto';
  import { UpdateProfilDto } from 'src/profils/dto/update-profil.dto';
  
  @Injectable()
  export class UsersService {
    private supabase = getSupabaseClient();
    private profils_service: ProfilsService =new ProfilsService();
  
    async findAll() {
        let res = []
      const { data, error } = await this.supabase.auth.admin.listUsers();
      const profils= await this.profils_service.findAll();

      if (error) throw new BadRequestException(error.message);
      return data.users.map((user: any)=>({...user, profil: profils.find(p => p.id === user.id)}));
    }
  
    async findOne(id: string) {
      const { data, error } = await this.supabase.auth.admin.getUserById(id);
      if (error || !data.user) throw new NotFoundException(`Utilisateur ${id} introuvable`);
      console.log("eto");
      const profil = await this.profils_service.findOne(data.user.id);
      return {user:data.user , profil};
    }
  
    async create(dto: CreateUserDto) {
      const { data, error } = await this.supabase.auth.admin.createUser({
        email: dto.email,
        password: dto.password,
        email_confirm: dto.email_confirm,
      });
      if (error) throw new BadRequestException(error.message);
      const profil: CreateProfilDto = {
        full_name: dto.full_name,
        role: dto.role,
        avatar_url: dto.avatar_url
      } ;
      const profil_created = await this.profils_service.create(profil,data.user.id)
      
      return { user: data.user, profil : profil_created };
    }
    
    async update(id: string, dto: UpdateUserDto) {
      const user = this.findOne(id);
      if(!user) throw new NotFoundException(`Utilisateur ${id} introuvable`);
      const { data, error } = await this.supabase.auth.admin.updateUserById(id, {
        email: dto.email,
      });
  
      if (error) throw new BadRequestException(error.message);

      const new_profil_data: UpdateProfilDto = {
        full_name:dto.full_name,
        role: dto.role,
        avatar_url: dto.avatar_url
      };

      const updated_profil = await this.profils_service.update(data.user.id, new_profil_data);

      return {user: data.user, profil: updated_profil};
    }
  
    async remove(id: string) {
      const { error } = await this.supabase.auth.admin.deleteUser(id);
      if (error) throw new BadRequestException(error.message);
      return { message: `Utilisateur ${id} supprimé` };
    }
  }