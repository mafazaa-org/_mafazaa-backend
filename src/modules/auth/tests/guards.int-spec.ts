import { Test } from '@nestjs/testing';
import { AuthModule } from '../auth.module';
import { JwtGuard } from '../guards/jwt.guard';
import {
	CanActivate,
	ExecutionContext,
	UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AppModule } from '../../../app.module';

describe('Guards test', () => {
	let jwtGuard: CanActivate;
	let token;
	beforeAll(async () => {
		const moduleRef = await Test.createTestingModule({
			imports: [AppModule],
		}).compile();

		jwtGuard = moduleRef.get(JwtGuard);
		const jwtService = moduleRef.get(JwtService);
		token = jwtService.sign({
			_id: 'any',
			role: 'admin',
		});
	});

	describe('JWT guard test', () => {
		it('should return false with invalid token', () => {
			const context = {
				switchToHttp: () => ({
					getRequest: () => ({
						headers: {
							Authorization: 'Bearer this-is-jwt-token',
						},
					}),
				}),
			};
			const result = jwtGuard.canActivate(context as ExecutionContext);
			expect(result).toBe(false);
		});
		it('should return false with empty token', () => {
			const context = {
				switchToHttp: () => ({
					getRequest: () => ({
						headers: {},
					}),
				}),
			};
            const result = jwtGuard.canActivate(context as ExecutionContext)
			expect(result).toBe(
				false
			);
		});
		it('should return true with valid token', () => {
			const context = {
				switchToHttp: () => ({
					getRequest: () => ({
						headers: {
							Authorization: 'Bearer ' + token,
						},
					}),
				}),
			};
			const result = jwtGuard.canActivate(context as ExecutionContext);
			expect(result).toBe(true)
		});
	});
});
