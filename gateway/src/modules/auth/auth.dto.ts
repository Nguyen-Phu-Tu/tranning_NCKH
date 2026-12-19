import { IsByteLength, IsEmail, IsString, Length, MinLength } from 'class-validator'
import { Trim } from '../../common/validation'

export class LoginDto {
  @Trim() @IsString() @Length(1, 255) username!: string
  @IsString() password!: string
}

export class RegisterDto extends LoginDto {
  @Trim() @IsEmail() email!: string
  @MinLength(6) @IsByteLength(0, 72) declare password: string
}
