import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/services/user.service';
import { randomUUID } from 'crypto';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly userService: UserService,
  ) {}

  async signupAsGuest(): Promise<string> {
    const guestName = `guest-${randomUUID()}`;
    const newUser = await this.userService.create({
      name: guestName,
      role: 'client',
      isGuest: true
    });
    const payload = {
      sub: newUser._id,
      role: newUser.role
    }
    return this.jwtService.sign(payload);
  }
}
