import { Role } from "../constants/enum";
import { ComparePassword, HashPassword } from "../../utils/hash-password";

export class User {
    role: Role;
    id: number;
    firstname: string;
    lastname: string;
    email: string;
    passwordHash: string;
    createdAt: Date;
    updatedAt: Date;

    constructor(
        role: Role,
        id: number,
        firstname: string,
        lastname: string,
        email: string,
        passwordHash: string,
        createdAt: Date,
        updatedAt: Date
    ) {
        this.role = role ?? Role.USER ;
        this.id = id;
        this.firstname = firstname;
        this.lastname = lastname;
        this.email = email;
        this.passwordHash = passwordHash;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    async setPassword(password: string): Promise<void> {
        this.passwordHash = await HashPassword(password);
    }

    async comparePassword(password: string): Promise<boolean> {
        return await ComparePassword(password, this.passwordHash);
    }
}