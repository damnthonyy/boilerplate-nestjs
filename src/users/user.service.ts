import { BadRequestException, ConflictException, Inject, Injectable, NotFoundException } from "@nestjs/common";
import { CreateUserDto } from "./dto/create-user.dto";
import { User } from "./domain/user";
import { UpdateUserDto } from "./dto/update-user.dto";
import type { UserRepository } from "./user.repository";

export const USER_REPOSITORY = Symbol("USER_REPOSITORY");

@Injectable()
export class UserService {
    constructor(@Inject(USER_REPOSITORY) private readonly userRepository: UserRepository) {}

    async findByEmail(email: string): Promise<User | null> {
        return this.userRepository.findByEmail(email);
    }

    async create(createUserDto: CreateUserDto): Promise<User> {
        if (!createUserDto.password) {
            throw new BadRequestException("Password is required");
        }

        const existing = await this.userRepository.findByEmail(createUserDto.email);
        if (existing) {
            throw new ConflictException("Email already registered");
        }

        const user = new User(createUserDto.role, 0, createUserDto.firstname, createUserDto.lastname, createUserDto.email, "", new Date(), new Date());
        await user.setPassword(createUserDto.password);
        return this.userRepository.create(user);
    }

    async findAll(): Promise<User[]> {
        return this.userRepository.findAll();
    }

    async findById(id: number): Promise<User> {
        const user = await this.userRepository.findById(id);
        if (!user) {
            throw new NotFoundException("User not found");
        }
        return user;
    }

    async update(id: number, updateUserDto: UpdateUserDto): Promise<User> {
        const user = await this.userRepository.findById(id);
        if (!user) {
            throw new NotFoundException("User not found");
        }
        if (updateUserDto.firstname !== undefined) user.firstname = updateUserDto.firstname;
        if (updateUserDto.lastname !== undefined) user.lastname = updateUserDto.lastname;
        if (updateUserDto.email !== undefined) user.email = updateUserDto.email;
        if (updateUserDto.role !== undefined) user.role = updateUserDto.role;
        if (updateUserDto.password !== undefined) await user.setPassword(updateUserDto.password);
        await this.userRepository.update(user);
        return (await this.userRepository.findById(id))!;
    }

    async delete(id: number): Promise<void> {
        const user = await this.userRepository.findById(id);
        if (!user) {
            throw new NotFoundException("User not found");
        }
        await this.userRepository.delete(id);
    }
}
