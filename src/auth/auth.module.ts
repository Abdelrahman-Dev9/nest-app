import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    PrismaModule,
    JwtModule.register({
      global: true,
      secret:
        'e3d037588b1522590f524c0d2f1e67926239314eff63d69c2ab261d3411c811abe62ed7b92f337b7d6af034ca970fac57c02b52ac19b0ad954bdd692d7a85d29',
      signOptions: { expiresIn: '15m' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
