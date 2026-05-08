import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  metodoNovo() {
    return 'Olá do authservice';
  }
}
