import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { Post } from './entities/post.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from 'src/user/entities/user.entity';
import { createSlugFromText } from 'src/common/utils/create-slug-from-text';
import { generateRandomSuffix } from 'src/common/utils/generate-random-suffix';

@Injectable()
export class PostService {
  private readonly logger = new Logger(PostService.name);
  constructor(
    @InjectRepository(Post) private readonly postRepository: Repository<Post>,
  ) {}

  async create(createPostDto: CreatePostDto, author: User) {
    const post = this.postRepository.create({
      slug:
        createSlugFromText(createPostDto.title) + '-' + generateRandomSuffix(),
      title: createPostDto.title,
      excerpt: createPostDto.excerpt,
      content: createPostDto.content,
      coverImageUrl: createPostDto.coverImageUrl,
      author,
    });

    const postCreated = await this.postRepository
      .save(post)
      .catch((error: unknown) => {
        if (error instanceof Error) {
          this.logger.error('Erro ao criar post', error.stack);
        }

        throw new BadRequestException('Erro ao criar um post');
      });

    return postCreated;
  }

  findAll() {
    return `This action returns all post`;
  }

  findOne(id: number) {
    return `This action returns a #${id} post`;
  }

  update(id: number, updatePostDto: UpdatePostDto) {
    return `This action updates a #${id} post`;
  }

  remove(id: number) {
    return `This action removes a #${id} post`;
  }
}
