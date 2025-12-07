import { BadRequestException, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/services/user.service';
import { hash, compare, genSalt } from 'bcrypt';
import { randomUUID } from 'crypto';

@Injectable()
export class AuthService {
	constructor(
		private readonly jwtService: JwtService,
		private readonly userService: UserService,
	) {}

	async signupAsGuest() {
		const guestName = `guest-${randomUUID()}`;
		const newUser = await this.userService.create({
			name: guestName,
			role: 'client',
			isGuest: true,
		});
		const payload = {
			sub: (newUser._id as any).toString(),
			role: newUser.role,
		};
		const token = this.jwtService.sign(payload);
		return {
			token,
			...newUser
		}
	}

	async loginAsAdmin(loginAsAdminDto) {
		const [user] = (await this.userService.findMany({
			name: loginAsAdminDto.name,
		})) as any;
		if (!user) throw new BadRequestException('Wrong credentials');
		const isValid = await compare(loginAsAdminDto.password, user.password);
		if (!isValid) throw new BadRequestException('Wrong credentials');
		return this.jwtService.sign({
			sub: user._id,
			role: 'admin',
		});
	}
}
