import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsString, Validate } from "class-validator";
import { validateEmail, validatePassword } from "src/utils/validate-auth";

export class AuthLoginRequestDto {
    @ApiProperty({ description: 'The email of the user', example:'john.doe@example.com' })
    @IsEmail()
    @IsNotEmpty()
    @Validate(validateEmail)
    email: string;

    @ApiProperty({ description: 'The password of the user', example:'password' })
    @IsString()
    @IsNotEmpty()
    @Validate(validatePassword)
    password: string;
}