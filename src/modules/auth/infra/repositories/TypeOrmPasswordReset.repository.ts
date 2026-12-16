import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { PasswordResetToken } from "../../domain/entities/PasswordResetToken.entity";
import { IPasswordResetRepository } from "../../domain/repositories/PasswordResetRepository.interface";
import { PasswordResetTokenEntity } from "../entities/PasswordResetToken.entity";
import { PasswordResetTokenMapper } from "../mappers/PasswordResetToken.mapper";

@Injectable()
export class TypeOrmPasswordResetRepository implements IPasswordResetRepository {
  constructor(
    @InjectRepository(PasswordResetTokenEntity)
    private readonly repository: Repository<PasswordResetTokenEntity>,
  ) {}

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
