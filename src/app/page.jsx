
"use client"
import { useEffect, useState } from "react";
import Image from "next/image";
import { ApiMovie } from "@/services/api_movie";
import { Swiper, SwiperSlide } from "swiper/react";
import 'swiper/css';
import { buildUrlBackdrop, buildUrlImage } from "@/utils/build_url_image";

export default function Home() {
    const [popular, setPopular] = useState([]);
    const [featuredMovie, setFeaturedMovie] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchPopularMovies = async () => {
        try {
            setLoading(true);
            const response = await ApiMovie.getPopularMovies();

            if (!response?.results || response.results.length === 0) return;

            const filteredMovies = response.results.filter(
                movie => movie.poster_path && movie.backdrop_path
            );

            if (filteredMovies.length > 0) {
                setPopular(filteredMovies);
                setFeaturedMovie(filteredMovies[0]);
            }
        } catch (error) {
            console.error("Error fetching popular movies", error);
        } finally {
            setLoading(false); // Terminamos de cargar sea éxito o error
        }
    }

    useEffect(() => {
        fetchPopularMovies();
    }, []);

    // 4. Renderizado condicional para carga (Skeleton básico)
    if (loading) {
        return (
            <div className="w-full h-screen bg-black/90 flex items-center justify-center text-white animate-pulse">
                Cargando películas...
            </div>
        );
    }

    return (
        <main className="pb-10 bg-black min-h-screen">
            {/* Banner Principal */}
            {featuredMovie && (
                <div className="relative h-[50vh] md:h-[600px] w-full group">
                    {/* Usamos Next Image con priority para el LCP (Largest Contentful Paint) */}
                    <div className="absolute inset-0">
                        <Image
                            src={buildUrlBackdrop(featuredMovie.backdrop_path)}
                            alt={featuredMovie.title}
                            fill
                            priority
                            className="object-cover object-top"
                            sizes="100vw"
                        />
                    </div>

                    {/* Gradientes superpuestos para legibilidad de texto */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent" />

                    <div className="relative z-10 h-full flex items-end p-4 md:p-12 max-w-7xl mx-auto w-full">
                        <div className="animate-fade-in-up">
                            <h1 className="text-white text-3xl md:text-5xl font-bold mb-4 drop-shadow-lg">
                                {featuredMovie.title}
                            </h1>
                            <p className="text-gray-300 max-w-2xl text-sm md:text-base line-clamp-3 drop-shadow-md">
                                {featuredMovie.overview}
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Sección Carrusel */}
            <section className="max-w-7xl mx-auto px-4 mt-8">
                <h2 className="text-2xl font-bold text-white mb-4 pl-2 border-l-4 border-red-600">
                    Películas Populares
                </h2>

                <Swiper
                    spaceBetween={15}
                    slidesPerView={2.2} // .2 para mostrar que hay más contenido
                    breakpoints={{
                        640: { slidesPerView: 3.2 },
                        768: { slidesPerView: 4.2 },
                        1024: { slidesPerView: 6.2 },
                    }}
                    className="w-full"
                >
                    {popular.map((movie) => (
                        <SwiperSlide key={movie.id}>
                            {/* Convertimos el div en botón para accesibilidad */}
                            <button
                                onClick={() => setFeaturedMovie(movie)}
                                className="group relative w-full aspect-[2/3] rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:ring-2 hover:ring-white focus:outline-none focus:ring-2 focus:ring-red-500 text-left"
                            >
                                <Image
                                    src={buildUrlImage(movie.poster_path)}
                                    alt={movie.title}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 33vw, (max-width: 1200px) 20vw, 15vw"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                <div className="absolute bottom-0 p-3 w-full">
                                    <h3 className="text-white text-xs font-semibold line-clamp-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                                        {movie.title}
                                    </h3>
                                </div>
                            </button>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </section>
        </main>
    );
}
