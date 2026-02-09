import { ApiProperty,ApiPropertyOptional } from "@nestjs/swagger";
import { IsEmail, IsEnum, IsNotEmpty, IsString } from "class-validator";
import { Role } from "../constants/enum";
import { Transform } from "class-transformer";
export class CreateUserDto {

    @ApiProperty({ description: 'The role of the user', enum: Role })
    @IsEnum(Role)
    @IsNotEmpty()
    @Transform(({ value }: { value: string }) => value.toUpperCase())
    role: Role;

    @ApiProperty({ example:'John' })
    @IsString()
    @IsNotEmpty()
    firstname: string;

    @ApiProperty({ example:'Doe' })
    @IsString()
    @IsNotEmpty()
    lastname: string;

    @ApiProperty({ example:'john.doe@example.com' })
    @IsEmail()
    @Transform(({ value }: { value: string }) => value.toLowerCase())
    @IsNotEmpty()
    email: string;

    @ApiProperty({ description: 'The password of the user' })
    @IsString()
    @IsNotEmpty()
    password: string;
}