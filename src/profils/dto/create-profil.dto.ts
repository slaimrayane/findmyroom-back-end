import { IsString, IsEnum } from 'class-validator';
import { UserRole } from 'src/common/enums/user-role.enum';

export class CreateProfilDto {
    @IsString()
    full_name: string

    @IsEnum(UserRole)
    role : UserRole

    @IsString()
    avatar_url: string
}
