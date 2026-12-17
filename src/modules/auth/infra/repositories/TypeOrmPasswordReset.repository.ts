import { PasswordResetToken } from "@/modules/auth/domain/entities/PasswordResetToken.entity";
import { IPasswordResetRepository } from "@/modules/auth/domain/repositories/PasswordResetRepository.interface";
import { PasswordResetTokenEntity } from "@/modules/auth/infra/entities/PasswordResetToken.entity";
import { PasswordResetTokenMapper } from "@/modules/auth/infra/mappers/PasswordResetToken.mapper";

import { DataSource, Repository } from "typeorm";

export class TypeOrmPasswordResetRepository implements IPasswordResetRepository {
  private readonly repository: Repository<PasswordResetTokenEntity>;

  constructor(dataSource: DataSource) {
    this.repository = dataSource.getRepository(PasswordResetTokenEntity);
  }

  async save(token: PasswordResetToken): Promise<void> {
    const entity = PasswordResetTokenMapper.toPersistence(token);
    await this.repository.save(entity);
  }

  async findByTokenHash(tokenHash: string): Promise<PasswordResetToken | null> {
    const entity = await this.repository.findOne({ where: { tokenHash } });
    if (!entity) return null;
    return PasswordResetTokenMapper.toDomain(entity);
  }

  async deleteByUserId(userId: string): Promise<void> {
    await this.repository.delete({ userId });
  }
}
