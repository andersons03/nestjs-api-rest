import { Module } from '@nestjs/common';
import { HashingService } from './hasinng/hasinng.service';
import { BcryptHashingService } from './hasinng/bcrypt-hashing.service';

@Module({
  providers: [
    {
      provide: HashingService,
      useClass: BcryptHashingService,
    },
  ],
  exports: [HashingService],
})
export class CommonModule {}
