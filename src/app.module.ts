import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { UserModule } from "./users/user.module";
import { AuthModule } from "./auth/auth.module";
import auth from "./auth/config/auth.config";
import { UserEntity } from "./users/entities/user.entity";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [auth],
      envFilePath: [".env"],
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: "postgres",
        host: config.get("DATABASE_HOST", "localhost"),
        port: parseInt(config.get("DATABASE_PORT", "5432"), 10),
        username: config.get("DATABASE_USER", "postgres"),
        password: config.get("DATABASE_PASSWORD", "secret"),
        database: config.get("DATABASE_NAME", "boilerplate_db"),
        entities: [UserEntity],
        synchronize: config.get("NODE_ENV") !== "production",
        logging: config.get("NODE_ENV") === "development",
      }),
    }),
    UserModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
