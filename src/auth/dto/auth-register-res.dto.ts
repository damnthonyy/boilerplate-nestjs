import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsObject, IsString } from "class-validator";
import { User } from "src/users/domain/user";

export class AuthRegisterResponseDto {
    @ApiProperty({  example:'267R14E7585165' })
    @IsString()
    @IsNotEmpty()
    token: string;

    @ApiProperty({  example:'267R14E7585165' })
    @IsString()
    @IsNotEmpty()
    refreshToken: string;

    @ApiProperty({  example:3600 })
    @IsNumber()
    @IsNotEmpty()
    expireToken:number; 

    @ApiProperty({  })
    @IsObject()
    @IsNotEmpty()
    user: User;
}