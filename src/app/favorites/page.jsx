"use client";

import { useContext, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ApiMovie } from "@/services/api_movie";
import { FavoriteMovieContext } from "@/context/favoriteMovieContext";
import { buildUrlImage } from "@/utils/build_url_image";

export default function FavoritesPage() {
    const { favorites, toggleFavoriteMovie } = useContext(FavoriteMovieContext);
    const [favoriteMovies, setFavoriteMovies] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchFavoriteMoviesDetails = async () => {
        try {
            setLoading(true);
            if (favorites.length === 0) {
                setFavoriteMovies([]);
                setLoading(false);
                return;
            }

            const promises = favorites.map((id) => ApiMovie.getMovies(id));
            const results = await Promise.all(promises);
            setFavoriteMovies(results.filter(movie => movie));

        } catch (error) {
            console.error("Error cargando favoritos", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFavoriteMoviesDetails();
    }, [favorites]);

    return (
        <div className="min-h-screen bg-black text-gray-100 py-10 font-sans">

            <div className="max-w-7xl mx-auto px-4 mb-8 border-b border-gray-800 pb-4 flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Mis Favoritos</h1>
                    <p className="text-gray-400 text-sm">
                        Tienes <span className="text-red-500 font-bold">{favorites.length}</span> películas guardadas
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4">
                {loading && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                        {[...Array(5)].map((_, i) => (
                            <div key={i} className="aspect-[2/3] bg-gray-800 rounded-xl animate-pulse" />
                        ))}
                    </div>
                )}

                {!loading && favoriteMovies.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                        <div className="bg-gray-900 p-6 rounded-full mb-6">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 text-gray-600">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">Aún no tienes favoritos</h2>
                        <p className="text-gray-400 mb-8 max-w-md">Explora nuestra colección y guarda las películas que más te gusten para verlas después.</p>
                        <Link
                            href="/movies"
                            className="bg-red-600 text-white px-8 py-3 rounded-full font-bold hover:bg-red-700 transition-colors shadow-lg shadow-red-900/20"
                        >
                            Explorar Películas
                        </Link>
                    </div>
                )}
                {!loading && favoriteMovies.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                        {favoriteMovies.map((movie) => (
                            <div
                                key={movie.id}
                                className="group relative bg-[#111] rounded-xl overflow-hidden shadow-lg border border-gray-800 hover:border-gray-600 transition-all duration-300"
                            >
                                <div className="aspect-[2/3] relative w-full overflow-hidden">
                                    <Image
                                        src={buildUrlImage(movie.poster_path)}
                                        alt={movie.title}
                                        fill
                                        unoptimized // ⚡️ Velocidad
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                        sizes="(max-width: 768px) 50vw, 20vw"
                                    />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>

                                <button
                                    onClick={(e) => {
                                        e.preventDefault();
                                        toggleFavoriteMovie(movie.id);
                                    }}
                                    className="absolute top-2 right-2 p-2 bg-black/60 rounded-full text-gray-300 hover:bg-red-600 hover:text-white transition-all backdrop-blur-sm z-20 group/btn"
                                    title="Quitar de favoritos"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                                        <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z" clipRule="evenodd" />
                                    </svg>
                                </button>

                                <div className="absolute bottom-0 p-4 w-full bg-gradient-to-t from-black via-black/80 to-transparent">
                                    <h3 className="text-white text-sm font-bold line-clamp-2">
                                        {movie.title}
                                    </h3>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-yellow-500 text-xs">★ {movie.vote_average?.toFixed(1)}</span>
                                        <span className="text-gray-400 text-xs">• {new Date(movie.release_date).getFullYear()}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}