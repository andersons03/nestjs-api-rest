import {
  Body,
  Controller,
  Delete,
  Get,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
// import { CustomIntPipe } from 'src/common/pipe/custom-parse-int-pipe-pipe';
import { CreateUserDto } from './dto/create-user.dto';
import { UserService } from './user.service';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import type { AuthenticatedRequest } from 'src/auth/types/authenticated-request';
import { UpdateUserDto } from './dto/update-user.dto';
import { ResponseUserDto } from './dto/response-user.dto';
import { UpdatePasswordUserDto } from './dto/update-password';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  // @UseGuards(JwtAuthGuard)
  // @Get(':id')
  // findOnde(
  //   @Req() req: AuthenticatedRequest,
  //   @Param('id', CustomIntPipe) id: string,
  // ) {
  //   // console.log(req.user);

  //   return `Usuario ${id}`;
  // }

  @Post()
  async create(@Body() dto: CreateUserDto) {
    const user = await this.userService.create(dto);
    return new ResponseUserDto(user);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  async get(@Req() req: AuthenticatedRequest) {
    const user = await this.userService.findOneByOrFall({ id: req.user.id });

    return new ResponseUserDto(user);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('me')
  async remove(@Req() req: AuthenticatedRequest) {
    const user = await this.userService.remove(req.user.id);

    return new ResponseUserDto(user);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('me')
  async update(@Req() req: AuthenticatedRequest, @Body() dto: UpdateUserDto) {
    const user = await this.userService.update(req.user.id, dto);
    return new ResponseUserDto(user);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('me/password')
  async updatePassword(
    @Req() req: AuthenticatedRequest,
    @Body() dto: UpdatePasswordUserDto,
  ) {
    console.log(req);

    const user = await this.userService.updatePassword(req.user.id, dto);
    return new ResponseUserDto(user);
  }
}
