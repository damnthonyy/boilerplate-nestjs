import { CreateUserDto } from "./dto/create-user.dto";
import { UserService } from "./user.service";
import { ApiOperation, ApiResponse, ApiBody, ApiTags, ApiParam, ApiBearerAuth } from "@nestjs/swagger";
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, UseGuards } from "@nestjs/common";
import { User } from "./domain/user";
import { UpdateUserDto } from "./dto/update-user.dto";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";

@ApiTags("Users")
@Controller("users")
export class UserController {
    constructor(private readonly userService: UserService) {}

    @Post("create")
    @ApiOperation({ summary: 'Create a new user' })
    @ApiResponse({ status: 201, description: 'User created successfully' })
    @ApiBody({ type: CreateUserDto })
    async create(@Body() createUserDto: CreateUserDto): Promise<User> {
        return this.userService.create(createUserDto);
    }

    @Get("all")
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @ApiOperation({ summary: 'Get all users' })
    @ApiResponse({ status: 200, description: 'Users fetched successfully' })
    async findAll(): Promise<User[]> {
        return await this.userService.findAll();
    }

    @Get(":id")
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @ApiOperation({ summary: 'Get a user by id' })
    @ApiResponse({ status: 200, description: 'User fetched successfully' })
    @ApiParam({ name: 'id', description: 'The id of the user' })
    async findById(@Param('id', ParseIntPipe) id: number): Promise<User> {
        return await this.userService.findById(id);
    }

    @Put("update/:id")
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @ApiOperation({ summary: 'Update a user' })
    @ApiResponse({ status: 200, description: 'User updated successfully' })
    @ApiBody({ type: UpdateUserDto })
    async update(@Param('id', ParseIntPipe) id: number, @Body() updateUserDto: UpdateUserDto): Promise<User> {
        return await this.userService.update(id, updateUserDto);
    }

    @Delete("delete/:id")
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @ApiOperation({ summary: 'Delete a user' })
    @ApiResponse({ status: 200, description: 'User deleted successfully' })
    @ApiParam({ name: 'id', description: 'The id of the user' })
    async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
        return await this.userService.delete(id);
    }
}