import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';

@Injectable()
export class RoleGuard implements CanActivate {
	constructor(private readonly reflector: Reflector) {}
	canActivate(context: ExecutionContext): boolean {
		const req = context.switchToHttp().getRequest();
		const { role } = req.user;
		const requiredRoles = this.reflector.get<string[]>(
			'roles',
			context.getHandler(),
		);
		return requiredRoles.includes(role);
	}
}
