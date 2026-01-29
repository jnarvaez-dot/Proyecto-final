"use client"

import QRCode from "react-qr-code";

export default function QRModal({movie, onClose}) {

    if (!movie) return null

    const qrdata = JSON.stringify({
        id_movie: movie.id,
        title: movie.title,
        overview: movie.overview,
        rating: movie.vote_average ? movie.vote_average.toFixed(2) : "N/A",
        poster: movie.poster_path
            ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
            : null,
    });

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300"
            onClick={onClose}
        >
            <div
                className="bg-[#111] border border-gray-800 p-8 rounded-3xl max-w-sm w-full text-center relative shadow-2xl animate-in zoom-in duration-300"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors p-2"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <h2 className="text-xl font-bold mb-1 text-white leading-tight">{movie.title}</h2>
                <p className="text-gray-400 text-sm mb-6">Escanea el ticket digital</p>

                <div className="bg-white p-4 rounded-2xl inline-block mx-auto shadow-[0_0_30px_rgba(255,255,255,0.05)]">
                    <QRCode
                        size={180}
                        style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                        value = {qrdata}
                        viewBox={`0 0 256 256`}
                    />
                </div>

                <div className="mt-6 pt-6 border-t border-gray-800">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 block mb-1">Movie Identifier</span>
                    <span className="text-2xl font-mono font-bold text-red-600 tracking-wider">
                        #{movie.id}
                    </span>
                </div>
            </div>
        </div>
    );
};
