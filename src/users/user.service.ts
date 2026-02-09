import { BadRequestException, ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { CreateUserDto } from "./dto/create-user.dto";
import { User } from "./domain/user";
import { UpdateUserDto } from "./dto/update-user.dto";

@Injectable()
export class UserService {
    constructor() {}

    async findByEmail(email: string): Promise<User | null> {
        // TODO: récupérer via repository quand une BDD sera branchée
        return null;
    }

    async create(createUserDto: CreateUserDto): Promise<User> {
        if (!createUserDto.password) {
            throw new BadRequestException("Password is required");
        }

        const user = new User();
        user.role = createUserDto.role;
        user.firstname = createUserDto.firstname;
        user.lastname = createUserDto.lastname;
        user.email = createUserDto.email;
        await user.setPassword(createUserDto.password);
        user.createdAt = new Date();
        user.updatedAt = new Date();
        // TODO: vérifier unicité email + persister quand un repository (ex. BDD) sera branché
        return user;
    }

    async findAll(): Promise<User[]> {
        // TODO: retourner les users depuis le repository quand une BDD sera branchée
        return [];
    }

    async findById(id: number): Promise<User> {
        // TODO: récupérer le user par id depuis le repository quand une BDD sera branchée
        throw new NotFoundException("User not found");
    }

    async update(id: number, updateUserDto: UpdateUserDto): Promise<User> {
        // TODO: récupérer + mettre à jour via le repository quand une BDD sera branchée
        throw new NotFoundException("User not found");
    }

    async delete(id: number): Promise<void> {
        // TODO: supprimer via le repository quand une BDD sera branchée
        throw new NotFoundException("User not found");
    }
}
