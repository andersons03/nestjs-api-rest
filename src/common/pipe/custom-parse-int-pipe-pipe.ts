import { BadRequestException, ParseIntPipe } from '@nestjs/common';

export class CustomIntPipe extends ParseIntPipe {
  constructor() {
    super({
      exceptionFactory: () =>
        new BadRequestException('Valor deve ser um number'),
    });
  }
}
