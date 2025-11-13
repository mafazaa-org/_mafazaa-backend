import { Controller, Post, Query } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post('login')
  signup(@Query('by') method) {
    if (method == 'guest') {
      return this.authService.signupAsGuest();
    }
  }
}
