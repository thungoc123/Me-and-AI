import prisma from "@/lib/prisma";

export default async function AdminPage() {
  const stats = {
    domains: await prisma.domain.count(),
    series: await prisma.series.count(),
    concepts: await prisma.keyConcept.count(),
    articles: await prisma.article.count()
  }

  return (
    <div>
      <h2 className="text-xl font-medium mb-6">Overview</h2>
      
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Domains', value: stats.domains },
          { label: 'Series', value: stats.series },
          { label: 'Concepts', value: stats.concepts },
          { label: 'Articles', value: stats.articles }
        ].map(stat => (
          <div key={stat.label} className="p-5 border border-gray-100 rounded-xl bg-gray-50/50">
            <div className="text-sm font-medium text-gray-500 mb-1">{stat.label}</div>
            <div className="text-3xl font-semibold tracking-tight text-gray-900">{stat.value}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
