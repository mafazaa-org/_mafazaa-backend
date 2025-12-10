import { BadRequestException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/services/user.service';
import { compare } from 'bcrypt';
import { randomUUID } from 'crypto';
import { IUserFromToken } from '../user/interfaces/user.interface';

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
			...newUser,
		};
	}

	async loginAsAdmin(loginAsAdminDto) {
		const [admin] = (await this.userService.findMany({
			name: loginAsAdminDto.name,
		})) as any;
		if (!admin) throw new BadRequestException('Wrong credentials');
		const isValid = await compare(loginAsAdminDto.password, admin.password);
		if (!isValid) throw new BadRequestException('Wrong credentials');
		const token = this.jwtService.sign({
			sub: admin._id,
			role: 'admin',
		});
		return {
			token,
			...admin,
		};
	}

	async getUserFromToken(user: IUserFromToken) {
		const userData: any = await this.userService.findUnique({
			_id: user.sub,
		});
		if (!userData) throw new NotFoundException('User not found')
		if (userData.password) delete userData.password;
		return userData;
	}
}
