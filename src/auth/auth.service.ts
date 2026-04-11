import { Body, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';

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
    const hashedPassword = await bcrypt.hash(password, 10);
    return this.prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        nationalID,
        mobilePhone,
      },
      select: {
        id: true,
        name: true,
        email: true,
        nationalID: true,
        mobilePhone: true,
        createdAt: true,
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
    const matchPassword = await bcrypt.compare(body.password, user.password);
    if (!matchPassword) {
      throw new NotFoundException('Invalid username or password');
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
    const matchPassword = await bcrypt.compare(body.password, user.password);
    if (!matchPassword) {
      throw new NotFoundException('Invalid username or password');
    }
    return { message: 'login successful', user };
  }
}
