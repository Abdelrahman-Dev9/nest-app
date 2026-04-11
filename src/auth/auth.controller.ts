import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { loginWithEmail, loginWithNationalId } from './dto/login.dto';
import { signupDto } from './dto/signup.dto';
import { forgetPasswordDto } from './dto/forget-password.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('signup')
  signup(@Body() body: signupDto) {
    return this.authService.signup(
      body.name,
      body.email,
      body.password,
      body.nationalID,
      body.mobilePhone,
    );
  }
  @Post('loginWithId')
  loginWithId(
    @Body()
    body: loginWithNationalId,
  ) {
    return this.authService.loginWithId(body);
  }
  @Post('loginWithEmail')
  loginWithEmail(
    @Body()
    body: loginWithEmail,
  ) {
    return this.authService.loginWithEmail(body);
  }

  @Post('forgetPassword')
  forgetPassword(@Body() body: forgetPasswordDto) {
    return this.authService.forgetPassword(body);
  }
}
