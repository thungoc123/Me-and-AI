import prisma from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";

export default async function SeriesPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const series = await prisma.series.findUnique({
    where: { id },
    include: {
      domain: true,
      keyConcepts: {
        include: {
          _count: {
            select: { articles: true }
          }
        },
        orderBy: { name: 'asc' }
      }
    }
  });

  if (!series) return notFound();

  return (
    <div>
      <Breadcrumb items={[
        { label: "Home", href: "/" },
        { label: series.domain.name, href: `/domain/${series.domainId}` },
        { label: series.name }
      ]} />
      
      <div className="mb-10">
        <h1 className="text-3xl font-semibold mb-2">{series.name}</h1>
        <p className="text-gray-500">Key concepts in this series.</p>
      </div>

      {series.keyConcepts.length === 0 ? (
        <p className="text-gray-400 italic">No concepts exist here yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {series.keyConcepts.map((concept: any) => (
            <Link 
              key={concept.id} 
              href={`/concept/${concept.id}`}
              className="flex flex-col p-5 border border-gray-100 rounded-xl hover:border-gray-200 hover:shadow-sm transition-all group bg-white"
            >
              <h2 className="text-lg font-medium group-hover:text-black text-gray-800 mb-2">
                {concept.name}
              </h2>
              <p className="text-sm text-gray-500 line-clamp-2 mb-4 flex-1">
                {concept.description}
              </p>
              <div className="text-xs font-mono text-gray-400 bg-gray-50 self-start px-2 py-1 rounded">
                {concept._count.articles} articles
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
