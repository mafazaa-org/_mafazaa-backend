import { Body, Controller, ParseEnumPipe, Post, Query } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ApiBody, ApiOperation, ApiQuery, ApiResponse } from '@nestjs/swagger';
import { AuthResponseDto } from './dtos/response.dto';
import { SignupMethodsEnum } from '../../common';
import { loginDto } from './dtos/login.dto';

@Controller('auth')
export class AuthController {
	constructor(private readonly authService: AuthService) {}

	@ApiOperation({
		summary: 'sign up for new user',
	})
	@ApiResponse({
		status: 200,
		description: 'user signed up successfully',
		type: AuthResponseDto,
	})
	@ApiQuery({
		name: 'by',
		description: 'the way of signup',
		type: String,
		enum: SignupMethodsEnum,
		required: true,
	})
	@Post('signup')
	async signup(@Query('by', new ParseEnumPipe(SignupMethodsEnum)) method) {
		if (method == 'guest') {
			const token = await this.authService.signupAsGuest();
			return {
				token,
			};
		}
	}

	@ApiOperation({
		summary: 'log in for existing user',
	})
  @ApiBody({
    type: loginDto
  })
	@ApiResponse({
		status: 200,
		description: 'user signed up successfully',
		type: AuthResponseDto,
	})
	@ApiResponse({
		status: 400,
		description: 'Bad request, wrong credentials',
	})
	@Post('/login')
	async login(@Body() loginDto: loginDto) {
		const token = await this.authService.loginAsAdmin(loginDto);
		return {
			token,
		};
	}
}
