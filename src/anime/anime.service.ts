import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';


@Injectable()
export class AnimeService {

  constructor(
    private readonly httpService: HttpService
  ) {}


  async getAnimeList(){

    const response = await firstValueFrom(
      this.httpService.get(
        'https://api.jikan.moe/v4/top/anime'
      )
    );

    return response.data.data;

  }

}