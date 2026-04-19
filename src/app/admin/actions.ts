'use server'

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

// DOMAINS
export async function createDomain(formData: FormData) {
  const name = formData.get("name") as string;
  const projectId = formData.get("projectId") as string;
  if (!name || !projectId) return;

  await prisma.domain.create({ data: { name, projectId } })
  revalidatePath("/admin/domains")
}

export async function deleteDomain(id: string) {
  await prisma.domain.delete({ where: { id } })
  revalidatePath("/admin/domains")
}

// SERIES
export async function createSeries(formData: FormData) {
  const name = formData.get("name") as string;
  const domainId = formData.get("domainId") as string;
  if (!name || !domainId) return;

  await prisma.series.create({ data: { name, domainId } })
  revalidatePath("/admin/series")
}

export async function deleteSeries(id: string) {
  await prisma.series.delete({ where: { id } })
  revalidatePath("/admin/series")
}

// CONCEPTS
export async function createConcept(formData: FormData) {
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const seriesId = formData.get("seriesId") as string;
  if (!name || !description || !seriesId) return;

  await prisma.keyConcept.create({ data: { name, description, seriesId } })
  revalidatePath("/admin/concepts")
}

export async function deleteConcept(id: string) {
  await prisma.keyConcept.delete({ where: { id } })
  revalidatePath("/admin/concepts")
}

// ARTICLES
export async function createArticle(formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  const keyConceptId = formData.get("keyConceptId") as string;
  if (!title || !content || !keyConceptId) return;

  await prisma.article.create({ data: { title, content, keyConceptId } })
  revalidatePath("/admin/articles")
  redirect("/admin/articles")
}

export async function deleteArticle(id: string) {
  await prisma.article.delete({ where: { id } })
  revalidatePath("/admin/articles")
}
