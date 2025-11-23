import { Body, Controller, Post, Query } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post('signup')
  async signup(@Query('by') method) {
    if (method == 'guest') {
      const token = await this.authService.signupAsGuest();
      return {
        token
      }
    }
  }

  @Post('/login')
  login(@Body() loginDto){
    return this.authService.loginAsAdmin(loginDto)
  }
}
