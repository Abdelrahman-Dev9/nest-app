import { IsEmail, IsNotEmpty } from 'class-validator';

export class forgetPasswordDto {
  @IsEmail()
  @IsNotEmpty({ message: 'email is required' })
  email: string;
}
