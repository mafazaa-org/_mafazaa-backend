import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

@Injectable()
export class JwtGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}
  canActivate(context: ExecutionContext): boolean | Promise<boolean> {
    const req: Request = context.switchToHttp().getRequest();
    const header = req.headers['Authorization'] as string;
    if (!header) throw new UnauthorizedException('jwt not provided');
    const token = header.split(' ')[0];
    if (this.jwtService.verify(token)) return true;
    return false;
  }
}
