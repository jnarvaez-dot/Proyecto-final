import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import {ApiMovie} from "@/services/api_movie";
import {useEffect, useState} from "react";
import {buildUrlImage} from "@/utils/build_url_image";

export default function NowPlayingMoviesSwiper() {

    const [upcomingMovies, setUpcomingMovies] = useState([]);

    const fetchUpcomingMovies = async () => {
        const response = await ApiMovie.getUpcomingMovies();
        const filteredMovie = response.results.filter(movie => movie.poster_path)
        setUpcomingMovies(filteredMovie)
    }

    useEffect(() => {
        fetchUpcomingMovies();
    },[])
    return (

        <>
            <h2>Proximos estrenos</h2>
            <Swiper
                spaceBetween={50}
                slidesPerView={3}
                onSlideChange={() => console.log('slide change')}
                onSwiper={(swiper) => console.log(swiper)}
            >
                {
                    upcomingMovies.map((movie) => (
                        <SwiperSlide key={movie.id}>
                        <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer">
                            <div className="relative overflow-hidden">
                                <img
                                    src={buildUrlImage(movie.poster_path)}
                                    alt={movie.title}
                                    className="w-full aspect-[2/3] object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                <div className="absolute bottom-0 w-full p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <h3 className="text-white text-sm font-semibold text-center line-clamp-2">
                                        {movie.title}
                                    </h3>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>))
                }
            </Swiper>
        </>
    );
};
