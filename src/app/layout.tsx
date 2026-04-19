import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Link from 'next/link'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Minimal Knowledge Blog',
  description: 'Structure over noise. Clarity over features.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col">
        <header className="border-b border-gray-100 bg-white/80 backdrop-blur-sm sticky top-0 z-10 hidden sm:block">
          <div className="max-w-[700px] mx-auto px-6 h-16 flex items-center justify-between">
            <Link href="/" className="font-medium text-gray-900 tracking-tight flex items-center space-x-2">
              <span className="w-4 h-4 bg-gray-900 block rounded-sm"></span>
              <span>Knowledge Base</span>
            </Link>
            <nav className="text-sm font-medium text-gray-500">
              <Link href="/" className="hover:text-gray-900 transition-colors">Home</Link>
            </nav>
          </div>
        </header>
        <main className="flex-1 w-full max-w-[700px] mx-auto px-6 py-12 md:py-20">
          {children}
        </main>
        <footer className="py-12 mt-20 border-t border-gray-100 text-center text-sm text-gray-400 w-full max-w-[700px] mx-auto">
          Minimal Knowledge Blog &copy; {new Date().getFullYear()}
        </footer>
      </body>
    </html>
  )
}
