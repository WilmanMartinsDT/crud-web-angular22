import { inject, Service, signal } from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';
import { environment } from '../environment/environment';
import { MoviePayload } from '../common/models/movie.model';
import { firstValueFrom } from 'rxjs';

@Service()
export class MovieService {
  private readonly httpClient: HttpClient = inject(HttpClient);

  readonly currentPage = signal(1);
  readonly pageSize = signal(10);

  readonly isMutating = signal(false);
  readonly mutationError = signal<string | null>(null);

  // empieza el crud
  // GET
  readonly moviesResource = httpResource<ApiResponseMovies>(() => ({
    url: environment.urlBase + '/paginated',
    params: {
      page: this.currentPage(),
      pageSize: this.pageSize(),
    }
  }));

  readonly genresResource = httpResource(() => environment.urlBase + '/genres');

  constructor() {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        this.reloadAll();
      }
    })
  }


  private reloadAll() {
    this.moviesResource.reload();
    this.genresResource.reload();
  }

  setPage(page: number) {
    if (page >= 1){
      this.currentPage.set(page);
    }
  }

  // POST
  async createMovie(payload: MoviePayload) {
    this.isMutating.set(true);
    this.mutationError.set(null);

    try{
      const data = await firstValueFrom(this.httpClient.post(environment.urlBase, payload));
      console.log(data);
      this.reloadAll();
    }catch (e: any){
      console.error(e);
      this.mutationError.set(e.message);
      throw e;
    }finally {
      this.isMutating.set(false);
    }
  }
}
