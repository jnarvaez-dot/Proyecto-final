import React from 'react';
import Image from 'next/image';
import { buildUrlImage } from "@/utils/build_url_image";

export default function RecordRow({ movie, index }) {
    return (
        <tr className="border-b border-gray-800 hover:bg-white/5 transition-colors group">
            <td className="px-4 py-4 text-gray-500 text-sm font-mono">
                {String(index + 1).padStart(2, '0')}
            </td>

            <td className="px-4 py-4">
                <div className="flex items-center gap-4">
                    <div className="relative w-10 h-14 flex-shrink-0 overflow-hidden rounded-md border border-gray-700">
                        <Image
                            src={buildUrlImage(movie.poster)}
                            alt={movie.title}
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div>
                        <div className="text-sm font-bold text-white group-hover:text-red-500 transition-colors">
                            {movie.title}
                        </div>
                        <div className="text-[10px] text-gray-500 font-mono">
                            ID: {movie.id_movie}
                        </div>
                    </div>
                </div>
            </td>

            <td className="px-4 py-4 hidden md:table-cell">
                <p className="text-xs text-gray-400 line-clamp-2 max-w-xs">
                    {movie.overview}
                </p>
            </td>

            <td className="px-4 py-4 text-center">
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-yellow-400/10 text-yellow-500 text-xs font-bold">
                    ⭐ {movie.rating?.toFixed(1)}
                </span>
            </td>

            <td className="px-4 py-4 text-right">
                <div className="text-xs text-gray-300">
                    {new Date(movie.created_at).toLocaleDateString('es-ES', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric'
                    })}
                </div>
                <div className="text-[10px] text-gray-500 uppercase">
                    {movie.device_id?.substring(0, 8) || 'N/A'}...
                </div>
            </td>
        </tr>
    );
}