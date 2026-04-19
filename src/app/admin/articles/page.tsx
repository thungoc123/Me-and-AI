import prisma from "@/lib/prisma"
import Link from "next/link"
import { deleteArticle } from "../actions"

export default async function AdminArticles() {
  const articles = await prisma.article.findMany({ 
    include: { keyConcept: true },
    orderBy: { createdAt: 'desc' }
  })

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-medium">Manage Articles</h2>
        <Link 
          href="/admin/articles/new" 
          className="bg-gray-900 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-black transition-colors"
        >
          + New Article
        </Link>
      </div>
      
      <div className="border border-gray-100 rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 border-b border-gray-100 text-gray-500">
            <tr>
              <th className="p-4 font-medium">Article Title</th>
              <th className="p-4 font-medium hidden sm:table-cell">Concept</th>
              <th className="p-4 font-medium hidden sm:table-cell">Date</th>
              <th className="p-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {articles.map((a: any) => {
              const deleteAction = deleteArticle.bind(null, a.id);
              return (
                <tr key={a.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/30">
                  <td className="p-4 font-medium text-gray-900">
                    <Link href={`/article/${a.id}`} className="hover:underline">{a.title}</Link>
                  </td>
                  <td className="p-4 text-gray-500 hidden sm:table-cell">{a.keyConcept.name}</td>
                  <td className="p-4 text-gray-500 hidden sm:table-cell">
                    {new Date(a.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}
                  </td>
                  <td className="p-4 text-right">
                    <form action={deleteAction}>
                      <button type="submit" className="text-red-500 hover:text-red-700 font-medium">Delete</button>
                    </form>
                  </td>
                </tr>
              )
            })}
            {articles.length === 0 && (
              <tr><td colSpan={4} className="p-4 text-center text-gray-400">No articles yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
