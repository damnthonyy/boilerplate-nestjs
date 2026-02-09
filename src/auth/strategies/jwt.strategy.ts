import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { ConfigService } from "@nestjs/config";
import { User } from "../../users/domain/user";
import { Role } from "../../users/constants/enum";
import { type JwtPayloadType } from "./types/jwt-payload.types";
import { AuthConfig } from "../config/auth-config.type";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, "jwt") {
    constructor(configService: ConfigService) {
        const authConfig = configService.get<AuthConfig>("auth")!;
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: authConfig.secret ?? "fallback-secret",
        });
    }

    async validate(payload: JwtPayloadType): Promise<Partial<User>> {
        return {
            id: payload.userId,
            role: Role.USER,
            email: "",
            firstname: "",
            lastname: "",
        };
    }
}