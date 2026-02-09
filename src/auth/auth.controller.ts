import { Body, Controller, Post } from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags, ApiBody } from "@nestjs/swagger";
import { AuthService } from "./auth.service";
import { AuthLoginRequestDto } from "./dto/auth-login-req.dto";
import { AuthLoginResponseDto } from "./dto/auth-login-res.dto";
import { AuthRegisterRequestDto } from "./dto/auth-register-req.dto";
import { AuthRegisterResponseDto } from "./dto/auth-register-res.dto";

@ApiTags("Auth")
@Controller("auth")
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post("login")
    @ApiOperation({ summary: "Login (email + password)" })
    @ApiResponse({ status: 200, description: "Token and user information" })
    @ApiBody({ type: AuthLoginRequestDto })
    async login(@Body() loginDto: AuthLoginRequestDto): Promise<AuthLoginResponseDto> {
        return this.authService.login(loginDto);
    }

    @Post("register")
    @ApiOperation({ summary: "Register (creation of account)" })
    @ApiResponse({ status: 201, description: "Account created, token and user information" })
    @ApiBody({ type: AuthRegisterRequestDto })
    async register(@Body() registerDto: AuthRegisterRequestDto): Promise<AuthRegisterResponseDto> {
        return this.authService.register(registerDto);
    }
}
