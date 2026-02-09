import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsEnum, IsNotEmpty, IsString, Validate } from "class-validator";
import { Role } from "src/users/constants/enum";
import { validateEmail, validatePassword, validateFirstname, validateLastname } from "src/utils/validate-auth";

export class AuthRegisterRequestDto {
    @ApiProperty({  example:'john.doe@example.com' })
    @IsEmail()
    @IsNotEmpty()
    @Validate(validateEmail)
    email: string;

    @ApiProperty({  example:'password' })
    @IsString()
    @IsNotEmpty()
    @Validate(validatePassword)
    password: string;

    @ApiProperty({  example:'John' })
    @IsString()
    @IsNotEmpty()
    @Validate(validateFirstname)
    firstname: string;
    
    @ApiProperty({  example:'Doe' })
    @IsString()
    @IsNotEmpty()
    @Validate(validateLastname)
    lastname: string;

    @ApiProperty({  example:Role.USER })
    @IsEnum(Role)
    @IsNotEmpty()
    role: Role;
}