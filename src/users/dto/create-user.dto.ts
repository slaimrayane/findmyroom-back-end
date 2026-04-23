import { IsEmail, IsString, MinLength, IsEnum , IsBoolean} from 'class-validator';
import { UserRole } from 'src/common/enums/user-role.enum';

export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsString()
  full_name: string;
    
  @IsEnum(UserRole)
  role: UserRole

  @IsString()
  avatar_url: string

  @IsBoolean()
  email_confirm?: boolean;
}