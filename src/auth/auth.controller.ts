import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('signup')
  signup(
    @Body()
    body: {
      name: string;
      email: string;
      password: string;
      nationalID: string;
      mobilePhone: string;
    },
  ) {
    return this.authService.signup(
      body.name,
      body.email,
      body.password,
      body.nationalID,
      body.mobilePhone,
    );
  }
  @Post('login')
  login(
    @Body()
    body: {
      email: string;
      password: string;
    },
  ) {
    return this.authService.login(body);
  }
}
