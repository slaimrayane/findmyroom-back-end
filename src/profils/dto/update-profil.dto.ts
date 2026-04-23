import { IsString, IsOptional, IsEnum } from 'class-validator';
import { UserRole } from 'src/common/enums/user-role.enum';

export class UpdateProfilDto {
    @IsString()
    @IsOptional()
    full_name?: string

    @IsEnum(UserRole)
    @IsOptional()
    role?: UserRole

    @IsString()
    @IsOptional()
    avatar_url?: string
}
