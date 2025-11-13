import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { UserModule } from '../user/user.module';
import { JwtGuard } from './guards/guest.guard';

@Module({
  providers: [AuthService, JwtGuard],
  controllers: [AuthController],
  imports: [JwtModule.register({ secret: process.env.secret }), UserModule],
  exports: [JwtGuard]
})
export class AuthModule {}
