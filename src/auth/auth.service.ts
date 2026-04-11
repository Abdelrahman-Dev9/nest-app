import { Body, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  async signup(
    name: string,
    email: string,
    password: string,
    nationalID: string,
    mobilePhone: string,
  ) {
    return this.prisma.user.create({
      data: {
        name,
        email,
        password,
        nationalID,
        mobilePhone,
      },
    });
  }
  async login(@Body() body: { email: string; password: string }) {
    const user = await this.prisma.user.findUnique({
      where: {
        email: body.email,
      },
    });
    if (!user) {
      return null;
    }
    if (user.password !== body.password) {
      return null;
    }
    return { message: 'login successful', user };
  }
}
