import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Anime } from './entities/anime.entity';

@Injectable()
export class AnimeService {
  constructor(
    private readonly httpService: HttpService,
    @InjectRepository(Anime)
    private readonly animeRepository: Repository<Anime>,
  ) {}

  async getAnimeList() {
    const response = await firstValueFrom(
      this.httpService.get('https://api.jikan.moe/v4/top/anime'),
    );

    const animeList = response.data.data;

    for (const anime of animeList) {
      const exists = await this.animeRepository.findOne({
        where: {
          malId: anime.mal_id,
        },
      });

      if (!exists) {
        await this.animeRepository.save({
          malId: anime.mal_id,
          title: anime.title,
          imageUrl: anime.images.jpg.image_url,
          synopsis: anime.synopsis,
          koreanTitle: '',
        });
      }
    }

    return animeList;
  }
}