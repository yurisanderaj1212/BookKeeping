import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Página no encontrada — Chill Numbers',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-950 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2.5 mb-8">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width={40} height={40} aria-hidden="true">
            <rect width="100" height="100" rx="16" ry="16" fill="#2a9d9c" />
            <text x="8" y="40" fontFamily="Arial,Helvetica,sans-serif" fontWeight="700" fontSize="19" fill="white" dominantBaseline="middle">Chill</text>
            <text x="8" y="68" fontFamily="Arial,Helvetica,sans-serif" fontWeight="700" fontSize="19" fill="white" dominantBaseline="middle">Numbers</text>
          </svg>
          <span className="text-xl font-bold text-gray-900 dark:text-gray-100">Chill Numbers</span>
        </div>

        {/* 404 */}
        <div className="text-8xl font-black text-primary-500 mb-4 leading-none">404</div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-3">
          Página no encontrada
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
          La página que buscas no existe o fue movida. Verifica la URL o regresa al inicio.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Página de inicio
          </Link>
          <Link
            href="/auth/login"
            className="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Iniciar sesión
          </Link>
        </div>
      </div>
    </div>
  )
}
