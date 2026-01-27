"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/services/supabase";
import RecordRow from "@/components/TableRecord";

export default function HistorialPage() {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchHistory = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('history')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setHistory(data || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHistory(); }
        , []);

    return (
        <div className="min-h-screen bg-black text-white p-4 md:p-10">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-2xl font-bold mb-8 flex items-center gap-3">
                    <span className="w-2 h-8 bg-red-600 rounded-full"></span>
                    Registro de Actividad
                </h1>

                <div className="overflow-x-auto bg-[#0a0a0a] rounded-2xl border border-gray-800 shadow-2xl">
                    <table className="w-full text-left border-collapse">
                        <thead>
                        <tr className="bg-gray-900/50 text-gray-400 uppercase text-[10px] tracking-widest border-b border-gray-800">
                            <th className="px-4 py-4 font-medium">#</th>
                            <th className="px-4 py-4 font-medium">Película</th>
                            <th className="px-4 py-4 font-medium hidden md:table-cell">Sinopsis</th>
                            <th className="px-4 py-4 font-medium text-center">Score</th>
                            <th className="px-4 py-4 font-medium text-right">Fecha / Device</th>
                        </tr>
                        </thead>
                        <tbody>
                        {!loading && history.map((item, index) => (
                            <RecordRow key={item.id} movie={item} index={index} />
                        ))}
                        </tbody>
                    </table>

                    {loading && (
                        <div className="p-10 text-center text-gray-500 animate-pulse">
                            Cargando registros...
                        </div>
                    )}

                    {!loading && history.length === 0 && (
                        <div className="p-20 text-center text-gray-600">
                            No hay datos disponibles en el historial.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}