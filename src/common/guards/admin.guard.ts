import {
    CanActivate,
    ExecutionContext,
    Injectable,
    UnauthorizedException,
    ForbiddenException,
  } from '@nestjs/common';
  import { createClient } from '@supabase/supabase-js';
  import { ProfilsService } from 'src/profils/profils.service';
  
  @Injectable()
export class AdminGuard implements CanActivate {
  constructor(private profilsService: ProfilsService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers['authorization'];

    if (!authHeader?.startsWith('Bearer ')) {
      throw new UnauthorizedException('Token manquant');
    }

    const token = authHeader.split(' ')[1];
    
    const userClient = createClient(
      process.env.SUPABASE_URL!,
      process.env.SUPABASE_ANON_KEY!
    );

    const { data, error } = await userClient.auth.getUser(token);

    if (error || !data?.user) {
      console.log("Détail erreur Supabase:", error);
      throw new UnauthorizedException('Session invalide ou expirée');
    }

    const profil = await this.profilsService.findOne(data.user.id);
    
    if (!profil || profil.role !== 'admin') {
      throw new ForbiddenException('Accès réservé aux admins');
    }

    request.user = data.user;
    return true;
  }
}
