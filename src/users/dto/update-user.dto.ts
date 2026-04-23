import { IsString, IsOptional, IsEmail, IsEnum } from 'class-validator';
import { UserRole } from 'src/common/enums/user-role.enum';

export class UpdateUserDto {
  @IsEmail()
  @IsOptional()
  email?: string;

  @IsString()
  @IsOptional()
  full_name?: string;

  @IsEnum(UserRole)
  role?: UserRole

  @IsString()
  avatar_url?: string
}