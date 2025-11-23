import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { UserModule } from '../user/user.module';
import { JwtGuard } from './guards/jwt.guard';
import { RoleGuard } from './guards/role.guard';

@Module({
  providers: [AuthService, RoleGuard, JwtGuard],
  controllers: [AuthController],
  imports: [JwtModule.register({ secret: process.env.secret || 'afkdjfoiewfiodkafnvlkcxdk' }), UserModule],
  exports: [JwtGuard, RoleGuard, JwtModule]
})
export class AuthModule {}
