import { apiMovieInstance } from "@/http/api_movie_instance";

export class ApiMovie {

    static async getPopularMovies() {
        const response = await apiMovieInstance.get("/movie/popular", {
            params: {
                language: "es-ES",
            }
        });
        return response.data;
    }

    static async getDiscoverMovies({page= 1, genreID = null}) {
        const response = await apiMovieInstance.get(`/discover/movie`, {
            params: {
                language: "es-ES",
                page,
                with_genres: genreID || undefined,
                sort_by: "popularity.desc",
            }
        })
        return response.data;
    }

    static async getGenres() {
        const response = await apiMovieInstance.get("/genre/movie/list", {
            params: { language: "es-ES" }
        });
        return response.data;
    }

    static async getUpcomingMovies() {
        const response = await apiMovieInstance.get("/movie/upcoming", {
            params: {
                language: "es-ES",
            }
        });
        return response.data;
    }

    static async getMovies(movie_id) {
        const response = await apiMovieInstance.get(`/movie/${movie_id}`, {
            params: {
                language: "es-ES",
            }
        })
        return response.data;
    }

    static async searchMovies(movie) {
        if (!movie) return {results:[]}
        const response = await apiMovieInstance.get("/search/movie", {
            params: {
                language: "es-ES",
                query: movie,
            }
        })
        return response.data;
    }
}
