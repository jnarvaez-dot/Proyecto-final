"use client"
import React, {useState} from 'react';
import {FavoriteMovieContext} from "@/context/favoriteMovieContext";

export default function FavoritesProvider({ children }) {

    const [favorites, setFavorites] = useState([]);

    const addFavoriteMovie = (id) => {
        setFavorites([...favorites, id]);
        console.log({favorites});
    }

    const removeFavoriteMovie = (id) => {
        const filteredFavorites = favorites.filter(movieID => movieID !== id);
        setFavorites(filteredFavorites);
    }

    const toggleFavoriteMovie = (id) => {
        favorites.includes(id) ? removeFavoriteMovie(id) : addFavoriteMovie(id);
    }

    const isFavorite = (id) => {
        return favorites.includes(id);
    }

    return (
        <FavoriteMovieContext.Provider value={{favorites, addFavoriteMovie, removeFavoriteMovie, isFavorite, toggleFavoriteMovie}}>
            {children}
        </FavoriteMovieContext.Provider>
    );
};
