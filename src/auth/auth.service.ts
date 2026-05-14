import { Injectable, UnauthorizedException } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { UserService } from 'src/user/user.service';
import { HashingService } from 'src/common/hasinng/hasinng.service';
import { JwtService } from '@nestjs/jwt';
import { JwtPayload } from './types/jwt-payload.types';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly hashing: HashingService,
    private readonly jwtService: JwtService,
  ) {}

  async doLogin(loginDto: LoginDto) {
    // Verificar email
    const user = await this.userService.findByEmail(loginDto.email);
    const error = new UnauthorizedException('Usuaro ou senha invalido');
    if (!user) {
      throw error;
    }

    // Verifica a senha
    const isPasswordValid = await this.hashing.compare(
      loginDto.password,
      user.password,
    );

    if (!isPasswordValid) {
      throw error;
    }

    // JwtService <- JwtModule
    const jwtPayload: JwtPayload = {
      sub: user.id,
      email: user.email,
    };

    const accessToken = await this.jwtService.signAsync(jwtPayload);

    user.forceLogout = false;

    await this.userService.save(user);

    return { accessToken };
  }
}
