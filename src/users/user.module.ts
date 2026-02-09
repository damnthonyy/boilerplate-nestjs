import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UserController } from "./user.controller";
import { UserService } from "./user.service";
import { UserEntity } from "./entities/user.entity";
import { TypeOrmUserRepository } from "./TypeOrmUserRepository";
import { USER_REPOSITORY } from "./user.service";

@Module({
    imports: [TypeOrmModule.forFeature([UserEntity])],
    exports: [UserService],
    controllers: [UserController],
    providers: [
        { provide: USER_REPOSITORY, useClass: TypeOrmUserRepository },
        UserService,
    ],
})
export class UserModule {}