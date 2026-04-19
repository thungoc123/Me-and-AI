import prisma from "@/lib/prisma";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export default async function Home() {
  const domains = await prisma.domain.findMany({
    include: {
      project: true,
      _count: {
        select: { series: true }
      }
    },
    orderBy: { name: 'asc' }
  });

  return (
    <div>
      <Breadcrumb items={[{ label: "Knowledge Base" }]} />
      
      <div className="mb-10 block">
        <h1 className="text-3xl font-semibold mb-2">Domains</h1>
        <p className="text-gray-500">Explore knowledge by major domains.</p>
      </div>

      {domains.length === 0 ? (
        <p className="text-gray-400 italic">No domains found. Run the seed script.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {domains.map((domain: any) => (
            <Link 
              key={domain.id} 
              href={`/domain/${domain.id}`}
              className="block p-5 border border-gray-100 rounded-xl hover:border-gray-300 hover:shadow-sm transition-all bg-white group"
            >
              <h2 className="text-lg font-medium group-hover:text-black text-gray-800 mb-1">
                {domain.name}
              </h2>
              <div className="text-sm text-gray-400 mt-2">
                {domain._count.series} series
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
