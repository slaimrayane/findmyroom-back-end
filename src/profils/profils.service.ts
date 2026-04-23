import {
    Injectable,
    NotFoundException,
    BadRequestException,
  } from '@nestjs/common';
  import { getSupabaseClient } from '../config/supabase.config';
import { CreateProfilDto } from './dto/create-profil.dto'; 
import { UpdateProfilDto } from './dto/update-profil.dto';  

@Injectable()
export class ProfilsService {
    private supabase = getSupabaseClient();

    async findAll() {
        const { data, error } = await this.supabase.from("profils").select("*");
        if (error) throw new BadRequestException(error.message);
        return data;
    }

    async findOne(id: string) {
        console.log("id",id);
        const { data, error } = await this.supabase.from("profils").select("*").eq("id", id).single();
        console.log("data",data);
        if(error || !data) throw new NotFoundException(`Profil ${id} introuvable`);
        return data;
    }

    async create(dto: CreateProfilDto,id:string) {
        const { data,error } = await this.supabase.from("profils").insert({id: id,full_name: dto.full_name, role: dto.role, avatar_url: dto.avatar_url}).select().single();
        if(error) throw new BadRequestException(error.message);
        return data
    }

    async update(id: string, dto: UpdateProfilDto){
        const { data,error } = await this.supabase.from("profils").update({full_name: dto.full_name, role: dto.role, avatar_url: dto.avatar_url}).eq("id", id).select().single();
        if(error) throw new BadRequestException(error.message);
        return data
    }
}