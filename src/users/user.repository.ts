import { User } from "./domain/user";

export interface UserRepository {
    findByEmail(email: string): Promise<User | null>;
    findById(id: number): Promise<User | null>;
    findAll(): Promise<User[]>;
    create(user: User): Promise<User>;
    update(user: User): Promise<void>;
    delete(id: number): Promise<void>;
    count(): Promise<number>;
}
