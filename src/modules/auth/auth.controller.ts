import {
	Body,
	Controller,
	Get,
	ParseEnumPipe,
	Post,
	Query,
	Req,
	UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { ApiBody, ApiOperation, ApiQuery, ApiResponse } from '@nestjs/swagger';
import { AuthResponseDto } from './dtos/response.dto';
import { SignupMethodsEnum } from '../../common';
import { loginDto } from './dtos/login.dto';
import { JwtGuard } from './guards/jwt.guard';
import { SignupAsGuestResponseDto } from './dtos/signup-as-guest.response.dto';

@Controller('auth')
export class AuthController {
	constructor(private readonly authService: AuthService) {}

	@ApiOperation({
		summary: 'sign up for new user',
	})
	@ApiResponse({
		status: 200,
		description: 'user signed up successfully',
		type: SignupAsGuestResponseDto,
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
			const data = await this.authService.signupAsGuest();
			return {
				success: true,
				message: 'User signed up successfully',
				data,
			};
		}
	}

	@ApiOperation({
		summary: 'log in for existing user',
	})
	@ApiBody({
		type: loginDto,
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
		const data = await this.authService.loginAsAdmin(loginDto);
		return {
			success: true,
			message: 'Admin logged in successfully',
			data,
		};
	}

	@UseGuards(JwtGuard)
	@Get('me')
	async getCurrentLoggedInUser(@Req() req) {
		const data = await this.authService.getUserFromToken(req.user);
		return {
			success: true,
			message: 'User is authenticated successfully',
			data,
		};
	}
}
