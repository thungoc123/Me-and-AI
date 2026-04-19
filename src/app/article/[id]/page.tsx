import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import { MDXRemote } from 'next-mdx-remote/rsc';

export default async function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = await prisma.article.findUnique({
    where: { id },
    include: {
      keyConcept: {
        include: {
          series: {
            include: { domain: true }
          }
        }
      }
    }
  });

  if (!article) return notFound();

  const concept = article.keyConcept;
  const series = concept.series;
  const domain = series.domain;

  return (
    <article>
      <Breadcrumb items={[
        { label: "Home", href: "/" },
        { label: domain.name, href: `/domain/${domain.id}` },
        { label: series.name, href: `/series/${series.id}` },
        { label: concept.name, href: `/concept/${concept.id}` },
        { label: "Article" }
      ]} />
      
      <header className="mb-12">
        <h1 className="text-4xl font-semibold mb-6 leading-tight tracking-tight text-gray-900">{article.title}</h1>
        <div className="text-sm text-gray-400 flex items-center space-x-3 border-b border-gray-100 pb-8">
          <time dateTime={article.createdAt.toISOString()}>
            {new Date(article.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}
          </time>
          <span>&middot;</span>
          <span className="font-mono text-xs bg-gray-50 px-2 py-1 rounded text-gray-500">{concept.name}</span>
        </div>
      </header>

      <div className="prose prose-gray max-w-none prose-a:text-black prose-a:font-medium prose-headings:tracking-tight prose-p:text-gray-700">
        <MDXRemote source={article.content} />
      </div>
    </article>
  );
}
