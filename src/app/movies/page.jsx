
"use client";

import { useContext, useEffect, useState } from "react";
import Image from "next/image"; // Importamos Image
import { ApiMovie } from "@/services/api_movie";
import { buildUrlImage } from "@/utils/build_url_image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FavoriteMovieContext } from "@/context/favoriteMovieContext";

import "swiper/css";
import "swiper/css/navigation";
import QRModal from "@/components/Modal";

export default function MoviesPage() {
    const [movies, setMovies] = useState([]);
    const [genres, setGenres] = useState([]);
    const [genreID, setGenreID] = useState(null);
    const [loading, setLoading] = useState(false);
    const [selectedMovie, setSelectedMovie] = useState(null);

    const { isFavorite, toggleFavoriteMovie } = useContext(FavoriteMovieContext);

    const [pagination, setPagination] = useState({
        page: 1,
        total_pages: 0,
        total_results: 0,
    });

    const fetchMovies = async () => {
        try {
            setLoading(true);
            if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });

            const response = await ApiMovie.getDiscoverMovies({
                page: pagination.page,
                genreID,
            });

            const filteredMovies = response.results.filter(movie => movie.poster_path);

            setMovies(filteredMovies);
            setPagination({
                page: response.page,
                total_pages: response.total_pages > 500 ? 500 : response.total_pages,
                total_results: response.total_results,
            });
        } catch (error) {
            console.error("Error fetching movies", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchGenresMovies = async () => {
        try {
            const response = await ApiMovie.getGenres();
            setGenres(response.genres);
        } catch (error) {
            console.error("Error fetching genres", error);
        }
    };

    const selectGenreID = (id) => {
        setGenreID(id);
        setPagination(prev => ({ ...prev, page: 1 }));
    };

    const handleNextPage = () => {
        if (pagination.page < pagination.total_pages) {
            setPagination(prev => ({ ...prev, page: prev.page + 1 }));
        }
    };

    const handlePreviewPage = () => {
        if (pagination.page > 1) {
            setPagination(prev => ({ ...prev, page: prev.page - 1 }));
        }
    };

    const handleFavoriteClick = (e, movieId) => {
        e.stopPropagation();
        toggleFavoriteMovie(movieId);
    }

    useEffect(() => {
        fetchGenresMovies();
    }, []);

    useEffect(() => {
        fetchMovies();
    }, [genreID, pagination.page]);


    return (
        <div className="min-h-screen bg-black text-gray-100 py-10 font-sans">

            <div className="relative max-w-7xl mx-auto px-4 mb-10 group">
                <Swiper
                    slidesPerView="auto"
                    spaceBetween={10}
                    modules={[Navigation]}
                    navigation={{
                        nextEl: ".swiper-button-next-genre",
                        prevEl: ".swiper-button-prev-genre",
                    }}
                    className="flex items-center select-none"
                >
                    <SwiperSlide style={{ width: "auto" }}>
                        <button
                            onClick={() => selectGenreID(null)}
                            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 border ${
                                genreID === null
                                    ? "bg-red-600 text-white border-red-600 shadow-[0_0_15px_rgba(220,38,38,0.5)]"
                                    : "bg-transparent text-gray-400 border-gray-700 hover:border-white hover:text-white"
                            }`}
                        >
                            Todos
                        </button>
                    </SwiperSlide>

                    {genres.map(genre => (
                        <SwiperSlide key={genre.id} style={{ width: "auto" }}>
                            <button
                                onClick={() => selectGenreID(genre.id)}
                                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 border ${
                                    genreID === genre.id
                                        ? "bg-red-600 text-white border-red-600 shadow-[0_0_15px_rgba(220,38,38,0.5)]"
                                        : "bg-transparent text-gray-400 border-gray-700 hover:border-white hover:text-white"
                                }`}
                            >
                                {genre.name}
                            </button>
                        </SwiperSlide>
                    ))}
                </Swiper>

                <div className="swiper-button-prev-genre absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center bg-black/80 rounded-full cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity border border-gray-700 text-white hover:bg-red-600">
                    ‹
                </div>
                <div className="swiper-button-next-genre absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center bg-black/80 rounded-full cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity border border-gray-700 text-white hover:bg-red-600">
                    ›
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4">
                {loading ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                        {[...Array(10)].map((_, i) => (
                            <div key={i} className="aspect-[2/3] bg-gray-800 rounded-xl animate-pulse" />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                        {movies.map(movie => (
                            <div
                                key={movie.id}
                                onClick={() => setSelectedMovie(movie)}
                                className="relative cursor-pointer group bg-[#111] rounded-xl overflow-hidden border border-transparent hover:border-gray-700 transition-all"
                            >
                                <div className="aspect-[2/3] relative w-full overflow-hidden">
                                    <Image
                                        src={buildUrlImage(movie.poster_path)}
                                        alt={movie.title}
                                        fill
                                        unoptimized
                                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                                        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
                                    />

                                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>

                                <button
                                    onClick={(e) => handleFavoriteClick(e, movie.id)}
                                    className="absolute top-2 right-2 p-2 bg-black/60 rounded-full hover:bg-red-600 transition-all backdrop-blur-sm z-30"
                                >
                                    {isFavorite(movie.id) ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-yellow-400">
                                            <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                                        </svg>
                                    ) : (
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-white">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                                        </svg>
                                    )}
                                </button>

                                <div className="absolute bottom-0 p-4 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-300 pointer-events-none">
                                    <h3 className="text-white text-xs font-bold line-clamp-1 drop-shadow-md">
                                        {movie.title}
                                    </h3>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <QRModal
                movie={selectedMovie}
                onClose={() => setSelectedMovie(null)}
            />
            <div className="flex justify-center items-center gap-4 py-12">
                <button
                    disabled={pagination.page === 1}
                    onClick={handlePreviewPage}
                    className="flex items-center gap-2 px-6 py-2 rounded-lg bg-gray-800 hover:bg-red-600 disabled:opacity-50 disabled:hover:bg-gray-800 transition-colors text-sm font-medium"
                >
                    Anterior
                </button>

                <span className="text-gray-400 text-sm">
                    Página <span className="text-white font-bold">{pagination.page}</span> de {pagination.total_pages}
                </span>

                <button
                    disabled={pagination.page === pagination.total_pages}
                    onClick={handleNextPage}
                    className="flex items-center gap-2 px-6 py-2 rounded-lg bg-gray-800 hover:bg-red-600 disabled:opacity-50 disabled:hover:bg-gray-800 transition-colors text-sm font-medium"
                >
                    Siguiente
                </button>
            </div>
        </div>
    );
}
