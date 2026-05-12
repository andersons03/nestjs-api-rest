import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authservice: AuthService) {}

  @Post('login')
  login(@Body() loginDto: LoginDto) {
    console.log(typeof loginDto, loginDto instanceof LoginDto);

    return this.authservice.doLogin(loginDto);
  }
}
