import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { CustomIntPipe } from 'src/common/pipe/custom-parse-int-pipe-pipe';
import { CreateUserDto } from './dto/create-user.dto';
import { UserService } from './user.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  findOnde(@Param('id', CustomIntPipe) id: string) {
    return `Usuario ${id}`;
  }

  @Post()
  create(@Body() dto: CreateUserDto) {
    return this.userService.create(dto);
  }
}
