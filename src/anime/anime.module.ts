import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AnimeController } from './anime.controller';
import { AnimeService } from './anime.service';
import { Anime } from './entities/anime.entity';

@Module({
  imports: [
    HttpModule,
    TypeOrmModule.forFeature([Anime]),
  ],
  controllers: [AnimeController],
  providers: [AnimeService],
})
export class AnimeModule {}