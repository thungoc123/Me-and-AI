import prisma from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";

export default async function DomainPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const domain = await prisma.domain.findUnique({
    where: { id },
    include: {
      series: {
        include: {
          _count: {
            select: { keyConcepts: true }
          }
        },
        orderBy: { name: 'asc' }
      }
    }
  });

  if (!domain) return notFound();

  return (
    <div>
      <Breadcrumb items={[
        { label: "Home", href: "/" },
        { label: domain.name }
      ]} />
      
      <div className="mb-10">
        <h1 className="text-3xl font-semibold mb-2">{domain.name}</h1>
        <p className="text-gray-500">Series within this domain.</p>
      </div>

      {domain.series.length === 0 ? (
        <p className="text-gray-400 italic">No series inside this domain.</p>
      ) : (
        <div className="flex flex-col space-y-3">
          {domain.series.map((s: any) => (
            <Link 
              key={s.id} 
              href={`/series/${s.id}`}
              className="flex justify-between items-center p-4 py-5 border-b border-gray-100 hover:bg-gray-50/50 transition-colors rounded-none"
            >
              <span className="font-medium text-gray-800">{s.name}</span>
              <span className="text-sm text-gray-400 bg-gray-50 px-2 py-1 rounded-md">{s._count.keyConcepts} concepts</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
