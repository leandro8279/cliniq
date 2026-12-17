import { User } from "@/modules/users/domain/entities/User.entity";
import { IUserRepository } from "@/modules/users/domain/repositories/UserRepository.interface";
import { UserEntity } from "@/modules/users/infra/entities/User.entity";
import { UserMapper } from "@/modules/users/infra/mappers/User.mapper";

import { DataSource, Repository } from "typeorm";

export class TypeOrmUserRepository implements IUserRepository {
  private readonly repository: Repository<UserEntity>;

  constructor(dataSource: DataSource) {
    this.repository = dataSource.getRepository(UserEntity);
  }

  async findByEmail(email: string): Promise<User | null> {
    const userEntity = await this.repository.findOne({ where: { email } });
    if (!userEntity) return null;
    return UserMapper.toDomain(userEntity);
  }

  async findById(id: string): Promise<User | null> {
    const userEntity = await this.repository.findOne({ where: { id } });
    if (!userEntity) return null;
    return UserMapper.toDomain(userEntity);
  }

  async save(user: User): Promise<void> {
    const userEntity = UserMapper.toPersistence(user);
    await this.repository.save(userEntity);
  }
}
