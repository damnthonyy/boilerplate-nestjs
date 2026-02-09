import { config } from "dotenv";
import { join } from "path";
import { DataSource } from "typeorm";
import { UserEntity } from "../src/users/entities/user.entity";
import { HashPassword } from "../src/utils/hash-password";

config({ path: join(process.cwd(), ".env") });

const dataSource = new DataSource({
    type: "postgres",
    host: process.env.DATABASE_HOST ?? "localhost",
    port: parseInt(process.env.DATABASE_PORT ?? "5432", 10),
    username: process.env.DATABASE_USER ?? "postgres",
    password: process.env.DATABASE_PASSWORD ?? "secret",
    database: process.env.DATABASE_NAME ?? "boilerplate_db",
    entities: [UserEntity],
    synchronize: false,
});

async function seed() {
    try {
        await dataSource.initialize();
        const repo = dataSource.getRepository(UserEntity);

        const existing = await repo.findOne({ where: { email: "admin@example.com" } });
        if (existing) {
            console.log("User admin@example.com existe déjà, seed ignoré.");
            await dataSource.destroy();
            return;
        }

        const passwordHash = await HashPassword("Admin123!");
        await repo.save(
            repo.create({
                firstname: "Admin",
                lastname: "Example",
                email: "admin@example.com",
                passwordHash,
            }),
        );
        console.log("Seed OK : utilisateur admin@example.com / Admin123!");
    } catch (err) {
        console.error("Erreur seed:", err);
        process.exit(1);
    } finally {
        await dataSource.destroy();
    }
}

seed();
