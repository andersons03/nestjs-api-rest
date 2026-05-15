import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { HashingService } from 'src/common/hasinng/hasinng.service';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private readonly usersRepository: Repository<User>,
    private readonly hashingService: HashingService,
  ) {}

  async create(dto: CreateUserDto) {
    // Email precisa ser unico
    const exist = await this.usersRepository.exists({
      where: {
        email: dto.email,
      },
    });

    if (exist) {
      throw new ConflictException('E-mail já existe');
    }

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

  findByEmail(email: string) {
    return this.usersRepository.findOneBy({ email });
  }

  findById(id: string) {
    return this.usersRepository.findOneBy({ id });
  }

  save(user: User) {
    return this.usersRepository.save(user);
  }
}
