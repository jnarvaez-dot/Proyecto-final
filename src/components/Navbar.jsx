import React from 'react';
import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="bg-gray-900 p-4 flex gap-6">
            <Link href="home" className="text-white font-medium hover:text-gray-300">Home</Link>
            <Link href="/movies" className="text-white font-medium hover:text-gray-300">Peliculas</Link>
            <Link href="/record" className="text-white font-medium hover:text-gray-300">Historial</Link>
            <Link href="/favorites" className="text-white font-medium hover:text-gray-300">Favoritos</Link>
            <Link href="/search" className="text-white font-medium hover:text-gray-300">Busqueda</Link>
        </nav>
    );
};
