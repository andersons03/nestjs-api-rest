import { Controller, Get, Param } from '@nestjs/common';
import { CustomIntPipe } from 'src/common/pipe/custom-parse-int-pipe-pipe';

@Controller('user')
export class UserController {
  @Get(':id')
  findOnde(@Param('id', CustomIntPipe) id: string) {
    console.log(typeof id);
    return `Usuario ${id}`;
  }
}
