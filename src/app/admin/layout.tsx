import Link from 'next/link'
import { logout } from '../login/actions'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900 tracking-tight flex items-center gap-3">
          Admin Dashboard
          <form action={logout} className="inline-flex">
            <button type="submit" className="text-xs font-normal bg-gray-100 px-2 py-1 rounded-md text-gray-500 hover:bg-gray-200 hover:text-gray-900 transition-colors">Logout</button>
          </form>
        </h1>
        <Link href="/" className="text-sm text-gray-500 hover:text-gray-900">&larr; Back to Site</Link>
      </div>
      
      <div className="flex border-b border-gray-100 mb-8 space-x-6 text-sm text-gray-500 overflow-x-auto">
        <Link href="/admin" className="pb-3 hover:text-gray-900">Overview</Link>
        <Link href="/admin/domains" className="pb-3 hover:text-gray-900">Domains</Link>
        <Link href="/admin/series" className="pb-3 hover:text-gray-900">Series</Link>
        <Link href="/admin/concepts" className="pb-3 hover:text-gray-900">Concepts</Link>
        <Link href="/admin/articles" className="pb-3 hover:text-gray-900">Articles</Link>
      </div>
      
      {children}
    </div>
  )
}
