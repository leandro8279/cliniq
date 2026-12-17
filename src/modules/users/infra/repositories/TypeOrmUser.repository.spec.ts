import { Repository } from 'typeorm';
import { TypeOrmUserRepository } from './TypeOrmUser.repository';
import { UserEntity } from '../entities/User.entity';
import { User } from '@/modules/users/domain/entities/User.entity';

describe('TypeOrmUserRepository', () => {
  let repository: TypeOrmUserRepository;
  let mockRepository: jest.Mocked<Repository<UserEntity>>;

  beforeEach(() => {
    mockRepository = {
      findOne: jest.fn(),
      save: jest.fn(),
    } as any;

    repository = new TypeOrmUserRepository(mockRepository);
  });

  it('deve encontrar um usuário por e-mail', async () => {
    const userEntity = new UserEntity();
    userEntity.id = '1';
    userEntity.email = 'joao@example.com';
    userEntity.name = 'João';
    userEntity.password = 'hash';
    userEntity.role = 'admin';
    userEntity.clinicId = 'c1';
    userEntity.unitId = 'u1';
    userEntity.createdAt = new Date();
    userEntity.updatedAt = new Date();

    mockRepository.findOne.mockResolvedValue(userEntity);

    const result = await repository.findByEmail('joao@example.com');

    expect(mockRepository.findOne).toHaveBeenCalledWith({ where: { email: 'joao@example.com' } });
    expect(result).toBeInstanceOf(User);
    expect(result?.getEmail).toBe('joao@example.com');
  });

  it('deve retornar null se o usuário não for encontrado', async () => {
    mockRepository.findOne.mockResolvedValue(null);

    const result = await repository.findByEmail('naoexiste@example.com');

    expect(result).toBeNull();
  });

  it('deve salvar um usuário', async () => {
    const user = User.create({ name: 'João', email: 'joao@ex.com', password: 'hash', role: 'admin', clinicId: 'c1', unitId: 'u1' });

    await repository.save(user);

    expect(mockRepository.save).toHaveBeenCalled();
  });
});
