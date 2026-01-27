'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
    { href: '/', label: 'Home' },
    { href: '/movies', label: 'Películas' },
    { href: '/favorites', label: 'Favoritos' },
    { href: '/search', label: 'Búsqueda' },
    { href: '/record', label: 'Historial' },
];

export default function Navbar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    return (
        <header className="bg-slate-900 border-b border-slate-800">
            <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <Link
                    href="/"
                    className="text-xl font-semibold text-indigo-400 tracking-wide"
                >
                    🎬 MovieApp
                </Link>
                <ul className="hidden md:flex gap-8">
                    {links.map(link => {
                        const active = pathname === link.href;
                        return (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className={`pb-1 transition-all duration-200 ${
                                        active
                                            ? 'text-indigo-400 border-b-2 border-indigo-400'
                                            : 'text-gray-300 hover:text-white'
                                    }`}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
                <button
                    className="md:hidden text-gray-300 text-2xl"
                    onClick={() => setOpen(!open)}
                    aria-label="Abrir menú"
                >
                    ☰
                </button>
            </nav>
            {open && (
                <ul className="md:hidden bg-slate-900 border-t border-slate-800 px-6 py-4 space-y-3">
                    {links.map(link => {
                        const active = pathname === link.href;
                        return (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className={`block transition ${
                                        active
                                            ? 'text-indigo-400 font-medium'
                                            : 'text-gray-300 hover:text-white'
                                    }`}
                                    onClick={() => setOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            )}
        </header>
    );
}
