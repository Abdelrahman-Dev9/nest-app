import { Body, Injectable, NotFoundException } from '@nestjs/common';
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
    const user = await this.prisma.user.findUnique({
      where: { email },
    });
    if (user) {
      throw new NotFoundException('user already Exist');
    }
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
  async loginWithId(@Body() body: { nationalID: string; password: string }) {
    const user = await this.prisma.user.findUnique({
      where: {
        nationalID: body.nationalID,
      },
    });
    if (!user) {
      throw new NotFoundException('user not found');
    }
    if (user.password !== body.password) {
      return null;
    }
    return { message: 'login successful', user };
  }
  async loginWithEmail(@Body() body: { email: string; password: string }) {
    const user = await this.prisma.user.findUnique({
      where: {
        email: body.email,
      },
    });
    if (!user) {
      throw new NotFoundException('user not found');
    }
    if (user.password !== body.password) {
      return null;
    }
    return { message: 'login successful', user };
  }
}
