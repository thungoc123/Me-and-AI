import prisma from "@/lib/prisma"
import { createConcept, deleteConcept } from "../actions"

export default async function AdminConcepts() {
  const concepts = await prisma.keyConcept.findMany({ include: { series: true }, orderBy: { name: 'asc' } })
  const seriesList = await prisma.series.findMany({ orderBy: { name: 'asc' } })

  return (
    <div>
      <h2 className="text-xl font-medium mb-6">Manage Concepts</h2>
      
      <div className="mb-10 bg-gray-50/50 p-6 rounded-xl border border-gray-100">
        <h3 className="text-sm font-semibold mb-4 uppercase tracking-wider text-gray-500">Add New Concept</h3>
        <form action={createConcept} className="flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <select name="seriesId" className="sm:w-1/3 px-3 py-2 border border-gray-200 rounded-md text-sm bg-white focus:outline-none focus:ring-2 focus:ring-black">
              {seriesList.map((s: any) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            <input 
              type="text" 
              name="name" 
              placeholder="Concept Name" 
              className="flex-1 px-3 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-black"
              required
            />
          </div>
          <textarea 
            name="description" 
            placeholder="A short description of this concept" 
            rows={2}
            className="w-full px-3 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-black"
            required
          ></textarea>
          <button type="submit" className="bg-gray-900 text-white px-5 py-2 rounded-md text-sm font-medium hover:bg-black transition-colors sm:self-start w-full sm:w-auto">
            Create Concept
          </button>
        </form>
      </div>

      <div className="border border-gray-100 rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 border-b border-gray-100 text-gray-500">
            <tr>
              <th className="p-4 font-medium">Concept Name</th>
              <th className="p-4 font-medium">Series</th>
              <th className="p-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {concepts.map((c: any) => {
              const deleteAction = deleteConcept.bind(null, c.id);
              return (
                <tr key={c.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/30">
                  <td className="p-4 font-medium text-gray-900">{c.name}</td>
                  <td className="p-4 text-gray-500">{c.series.name}</td>
                  <td className="p-4 text-right">
                    <form action={deleteAction}>
                      <button type="submit" className="text-red-500 hover:text-red-700 font-medium">Delete</button>
                    </form>
                  </td>
                </tr>
              )
            })}
            {concepts.length === 0 && (
              <tr><td colSpan={3} className="p-4 text-center text-gray-400">No concepts yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
