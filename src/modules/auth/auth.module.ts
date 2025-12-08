import { forwardRef, Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { UserModule } from '../user/user.module';
import { JwtGuard } from './guards/jwt.guard';
import { RoleGuard } from './guards/role.guard';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from '../user/entities/user.entity';

@Module({
	providers: [AuthService, RoleGuard, JwtGuard],
	controllers: [AuthController],
	imports: [
    MongooseModule.forFeature([
      {name: User.name, schema: UserSchema},
    ]),
		JwtModule.register({
			secret: process.env.secret || 'afkdjfoiewfiodkafnvlkcxdk',
		}),
    forwardRef(() => UserModule),
	],
	exports: [JwtGuard, RoleGuard, JwtModule],
})
export class AuthModule {}
