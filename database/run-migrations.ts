import { config } from "dotenv";
import { join } from "path";
import dataSource from "./data-source";

config({ path: join(process.cwd(), ".env") });

async function run() {
    try {
        await dataSource.initialize();
        const executed = await dataSource.runMigrations();
        console.log(`Migrations exécutées : ${executed.length}`);
        for (const m of executed) {
            console.log(`  - ${m.name}`);
        }
    } catch (err) {
        console.error("Erreur migrations:", err);
        process.exit(1);
    } finally {
        await dataSource.destroy();
    }
}

run();
