import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { HashingService } from 'src/common/hasinng/hasinng.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { UpdatePasswordUserDto } from './dto/update-password';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private readonly usersRepository: Repository<User>,
    private readonly hashingService: HashingService,
  ) {}

  async failIfEmailExists(email: string) {
    const exist = await this.usersRepository.exists({
      where: {
        email,
      },
    });

    if (exist) {
      throw new ConflictException('E-mail já existe');
    }
  }

  async findOneByOrFall(userData: Partial<User>) {
    const user = await this.usersRepository.findOneBy(userData);

    if (!user) {
      throw new NotFoundException('Usuáro não encontrada');
    }

    return user;
  }

  findByEmail(email: string) {
    return this.usersRepository.findOneBy({ email });
  }

  findById(id: string) {
    return this.usersRepository.findOneBy({ id });
  }

  async create(dto: CreateUserDto) {
    // Email precisa ser unico

    await this.failIfEmailExists(dto.email);

    // Precisa faze hash de senha
    const hashedPassword = await this.hashingService.hash(dto.password);

    //Salva no banco
    const newUser: CreateUserDto = {
      name: dto.name,
      email: dto.email,
      password: hashedPassword,
    };

    const created = await this.usersRepository.save(newUser);
    return created;
  }

  async update(id: string, dto: UpdateUserDto) {
    // return this.usersRepository.findOneBy({ id });
    if (!dto.name && !dto.email) {
      throw new BadRequestException('Dados não enviados');
    }

    const user = await this.findOneByOrFall({ id });

    user.name = dto.name ?? user.name;

    if (dto.email && dto.email !== user.email) {
      await this.failIfEmailExists(dto.email);
      user.email = dto.email;
      user.forceLogout = true;
    }

    return this.save(user);
  }

  async updatePassword(id: string, dto: UpdatePasswordUserDto) {
    const user = await this.findOneByOrFall({ id });
    const isCurrentPasswordValid = await this.hashingService.compare(
      dto.currentPassword,
      user.password,
    );

    if (!isCurrentPasswordValid) {
      throw new UnauthorizedException('Senha atual inválida');
    }

    user.password = await this.hashingService.hash(dto.newPassword);
    user.forceLogout = true;

    return this.save(user);
  }

  async remove(id: string) {
    const user = await this.findOneByOrFall({ id });
    await this.usersRepository.delete({ id });
    return user;
  }

  save(user: User) {
    return this.usersRepository.save(user);
  }
}
