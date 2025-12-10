import {
	CanActivate,
	ExecutionContext,
	Inject,
	Injectable,
	UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

@Injectable()
export class JwtGuard implements CanActivate {
	constructor(@Inject(JwtService) private readonly jwtService: JwtService) {}
	canActivate(context: ExecutionContext): boolean | Promise<boolean> {
		const req: Request = context.switchToHttp().getRequest();
		const header = req.headers['authorization'] as string;
		if (!header) throw new UnauthorizedException('JWT not provided in authorization header');
		const token = header.split(' ')[1];
		if (!token) throw new UnauthorizedException('JWT not provided in authorization header');
		try {
			this.jwtService.verify(token);
			const payload = this.jwtService.decode(token);
			req['user'] = payload;
			return true;
		} catch (error) {
			return false;
		}
	}
}
