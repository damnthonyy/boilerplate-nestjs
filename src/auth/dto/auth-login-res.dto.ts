import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsObject, IsString } from "class-validator";
import { User } from "src/users/domain/user";


export class AuthLoginResponseDto {
    @ApiProperty({ description: 'The token of the user', example:'267R14E7585165' })
    @IsString()
    @IsNotEmpty()
    token: string;

    @ApiProperty({ description: 'The refresh token of the user', example:'267R14E7585165' })
    @IsString()
    @IsNotEmpty()
    refreshToken: string;

    @ApiProperty({ description: 'The expiration time of the token in seconds', example:3600 })
    @IsNumber()
    @IsNotEmpty()
    expireToken:number;
    
    @ApiProperty({  })
    @IsObject()
    @IsNotEmpty()
    user: User;
}