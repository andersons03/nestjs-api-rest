import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CustomIntPipe } from 'src/common/pipe/custom-parse-int-pipe-pipe';
import { CreateUserDto } from './dto/create-user.dto';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get(':id')
  findOnde(@Param('id', CustomIntPipe) id: string) {
    return `Usuario ${id}`;
  }

  @Post()
  create(@Body() dto: CreateUserDto) {
    return this.userService.create(dto);
  }
}
