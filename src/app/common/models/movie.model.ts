
//traer del endpoint paginated
//duplicar el ApiResponseMovies y quitarle info y la movie es de 1 sola pelicula. ApiResponseMovie
//duplicar de nuevo ApiResponseMovies y sera ApiResponseGenres del endpoint genres y la data es un string[] sin info
//quitar el createdby y updatedby









export type MoviePayload = Omit<Movie, '_id'>;
