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

    async setPassword(password: string): Promise<void> {
        this.passwordHash = await HashPassword(password);
    }

    async comparePassword(password: string): Promise<boolean> {
        return await ComparePassword(password, this.passwordHash);
    }
}