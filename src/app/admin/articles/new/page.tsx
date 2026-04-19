import prisma from "@/lib/prisma"
import { createArticle } from "../../actions"
import Link from "next/link"

export default async function NewArticle() {
  const concepts = await prisma.keyConcept.findMany({ 
    include: { series: true },
    orderBy: { name: 'asc' } 
  });

  return (
    <div>
      <div className="flex items-center space-x-4 mb-6">
        <Link href="/admin/articles" className="text-gray-400 hover:text-gray-900">&larr;</Link>
        <h2 className="text-xl font-medium">Write New Article</h2>
      </div>

      <form action={createArticle} className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">Article Title</label>
          <input 
            type="text" 
            name="title" 
            placeholder="e.g. CAP Theorem Explained" 
            className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-black text-lg font-medium"
            required
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-6">
          <div className="flex flex-col gap-2 flex-1">
            <label className="text-sm font-medium text-gray-700">Key Concept</label>
            <select 
              name="keyConceptId" 
              className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-black bg-white"
            >
              {concepts.map((c: any) => (
                <option key={c.id} value={c.id}>{c.name} ({c.series.name})</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700 flex justify-between">
            <span>Content (Markdown)</span>
            <span className="text-gray-400 font-normal">Supports heading, list, bold, code...</span>
          </label>
          <textarea 
            name="content" 
            placeholder="# Your Article Title&#10;&#10;Start writing here..." 
            rows={15}
            className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-black font-mono text-sm leading-relaxed"
            required
          ></textarea>
        </div>

        <button 
          type="submit" 
          className="bg-gray-900 text-white px-8 py-3 rounded-md font-medium hover:bg-black transition-colors self-end w-full sm:w-auto"
        >
          Publish Article
        </button>
      </form>
    </div>
  )
}
