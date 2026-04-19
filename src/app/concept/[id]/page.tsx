import prisma from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";

export default async function ConceptPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const concept = await prisma.keyConcept.findUnique({
    where: { id },
    include: {
      series: {
        include: {
          domain: true
        }
      },
      articles: {
        orderBy: { createdAt: 'desc' }
      }
    }
  });

  if (!concept) return notFound();

  return (
    <div>
      <Breadcrumb items={[
        { label: "Home", href: "/" },
        { label: concept.series.domain.name, href: `/domain/${concept.series.domain.id}` },
        { label: concept.series.name, href: `/series/${concept.series.id}` },
        { label: concept.name }
      ]} />
      
      <div className="mb-12">
        <h1 className="text-3xl font-semibold mb-4">{concept.name}</h1>
        <div className="p-4 bg-gray-50 text-gray-700 rounded-lg text-sm leading-relaxed border border-gray-100">
          {concept.description}
        </div>
      </div>

      <div className="flex flex-col">
        <h2 className="text-sm font-semibold tracking-wider text-gray-400 uppercase mb-4">Articles</h2>
        {concept.articles.length === 0 ? (
          <p className="text-gray-400 italic">No articles published in this concept yet.</p>
        ) : (
          <ul className="space-y-1">
            {concept.articles.map((article: any) => (
              <li key={article.id}>
                <Link 
                  href={`/article/${article.id}`}
                  className="block py-3 hover:bg-gray-50/50 -mx-3 px-3 rounded-lg transition-colors group"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-800 group-hover:text-black">{article.title}</span>
                    <span className="text-sm text-gray-400 tabular-nums">
                      {new Date(article.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
