import { User } from "./domain/user";
import { UserRepository } from "./user.repository";
import { UserEntity } from "./entities/user.entity";
import { Repository } from "typeorm";
import { Role } from "./constants/enum";
import { InjectRepository } from "@nestjs/typeorm";


export class TypeOrmUserRepository implements UserRepository {
    
    constructor(@InjectRepository(UserEntity) private readonly userRepository: Repository<UserEntity>) {}

    async findByEmail(email: string): Promise<User | null> {
        const user = await this.userRepository.findOne({ where: { email }, select: ['id', 'firstname', 'lastname', 'email', 'passwordHash', 'createdAt', 'updatedAt'] });
        return user ? new User(Role.USER, user.id, user.firstname, user.lastname, user.email, user.passwordHash, user.createdAt, user.updatedAt) : null;
    }

    async findById(id: number): Promise<User | null> {
        const user = await this.userRepository.findOne({ where: { id }, select: ['id', 'firstname', 'lastname', 'email', 'passwordHash', 'createdAt', 'updatedAt'] });
        return user ? new User(Role.USER, user.id, user.firstname, user.lastname, user.email, user.passwordHash, user.createdAt, user.updatedAt) : null;
    }

    async findAll(): Promise<User[]> {
        const users = await this.userRepository.find({ select: ['id', 'firstname', 'lastname', 'email', 'passwordHash', 'createdAt', 'updatedAt'] });
        return users.map(user => new User(Role.USER, user.id, user.firstname, user.lastname, user.email, user.passwordHash, user.createdAt, user.updatedAt));
    }

    async create(user: User): Promise<User> {
        const entity = this.toEntity(user);
        const saved = await this.userRepository.save(entity);
        return new User(Role.USER, saved.id, saved.firstname, saved.lastname, saved.email, saved.passwordHash, saved.createdAt, saved.updatedAt);
    }

    async update(user: User): Promise<void> {
        const entity = this.toEntity(user);
        await this.userRepository.save(entity);
    }

    private toEntity(user: User): UserEntity {
        const entity = new UserEntity();
        entity.id = user.id;
        entity.firstname = user.firstname;
        entity.lastname = user.lastname;
        entity.email = user.email;
        entity.passwordHash = user.passwordHash;
        entity.createdAt = user.createdAt;
        entity.updatedAt = user.updatedAt;
        return entity;
    }

    async delete(id: number): Promise<void> {
        await this.userRepository.delete(id);
    }

    async count(): Promise<number> {
        return await this.userRepository.count();
    }
}