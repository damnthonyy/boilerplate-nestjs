import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
import { UserService } from "../users/user.service";
import { User } from "../users/domain/user";
import { AuthRegisterRequestDto } from "./dto/auth-register-req.dto";
import { AuthRegisterResponseDto } from "./dto/auth-register-res.dto";
import { AuthLoginRequestDto } from "./dto/auth-login-req.dto";
import { AuthLoginResponseDto } from "./dto/auth-login-res.dto";
import { CreateUserDto } from "../users/dto/create-user.dto";
import { AuthConfig } from "./config/auth-config.type";

@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UserService,
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService,
    ) {}

    private buildTokenResponse(user: User): { token: string; refreshToken: string; expireToken: number } {
        const payload = { userId: user.id, email: user.email, role: user.role };
        const token = this.jwtService.sign(payload);
        const refreshToken = this.jwtService.sign({ userId: user.id }, { expiresIn: "7d" });

        const authConfig = this.configService.get<AuthConfig>("auth");
        const expireInSeconds = authConfig?.expires === "7d" ? 7 * 24 * 60 * 60 : 3600;
        return { token, refreshToken, expireToken: expireInSeconds };
    }

    async register(registerRequestDto: AuthRegisterRequestDto): Promise<AuthRegisterResponseDto> {
        const createUserDto: CreateUserDto = {
            email: registerRequestDto.email,
            password: registerRequestDto.password,
            firstname: registerRequestDto.firstname,
            lastname: registerRequestDto.lastname,
            role: registerRequestDto.role,
        };
        const user = await this.userService.create(createUserDto);
        const { token, refreshToken, expireToken } = this.buildTokenResponse(user);
        return {
            token,
            refreshToken,
            expireToken,
            user,
        };
    }

    async login(loginRequestDto: AuthLoginRequestDto): Promise<AuthLoginResponseDto> {
        const user = await this.userService.findByEmail(loginRequestDto.email);
        if (!user) {
            throw new UnauthorizedException("email or password is incorrect ");
        }

        const isPasswordValid = await user.comparePassword(loginRequestDto.password);
        if (!isPasswordValid) {
            throw new UnauthorizedException("email or password is incorrect ");
        }

        const { token, refreshToken, expireToken } = this.buildTokenResponse(user);
        return {
            token,
            refreshToken,
            expireToken,
            user,
        };
    }
}
