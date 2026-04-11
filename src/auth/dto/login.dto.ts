import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Length,
  MinLength,
} from 'class-validator';

export class loginWithNationalId {
  @IsNotEmpty({ message: 'nationalId is required' })
  @IsString()
  @Length(14, 14, { message: 'nationalId must be 14 digits' })
  nationalID: string;
  @IsNotEmpty({ message: 'password is required' })
  @IsString()
  @MinLength(8)
  password: string;
}
export class loginWithEmail {
  @IsNotEmpty({ message: 'email is required' })
  @IsEmail()
  email: string;
  @IsNotEmpty({ message: 'password is required' })
  @IsString()
  @MinLength(8)
  password: string;
}
