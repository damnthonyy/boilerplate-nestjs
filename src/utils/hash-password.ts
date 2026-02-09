import * as bcrypt from 'bcrypt';

export async function HashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(password, salt);
}

export async function ComparePassword(password: string, hashString: string): Promise<boolean> {
    return bcrypt.compare(password, hashString);
}