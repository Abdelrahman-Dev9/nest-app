import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Length,
  MinLength,
} from 'class-validator';

export class signupDto {
  @IsNotEmpty({ message: 'name is required' })
  @IsString()
  name: string;

  @IsNotEmpty({ message: 'email is required' })
  @IsEmail()
  email: string;

  @IsNotEmpty({ message: 'password is required' })
  @IsString()
  @MinLength(8)
  password: string;

  @IsNotEmpty({ message: 'nationalId is required' })
  @IsString()
  @Length(14, 14, { message: 'nationalId must be 14 digits' })
  nationalID: string;

  @IsNotEmpty({ message: 'mobilePhone is required' })
  @IsString()
  @Length(11, 11, { message: 'mobilePhone must be 11 digits' })
  mobilePhone: string;
}
