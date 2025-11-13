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

  signupAsGuest() {
    const guestName = `guest-${randomUUID()}`;
    const newUser = this.userService.create({
      name: guestName,
      role: 'client',
    });
    return this.jwtService.sign(newUser, { expiresIn: '2Y' });
  }
}
