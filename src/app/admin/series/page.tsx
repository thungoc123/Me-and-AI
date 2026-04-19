import prisma from "@/lib/prisma"
import { createSeries, deleteSeries } from "../actions"

export default async function AdminSeries() {
  const series = await prisma.series.findMany({ include: { domain: true }, orderBy: { name: 'asc' } })
  const domains = await prisma.domain.findMany({ orderBy: { name: 'asc' } })

  return (
    <div>
      <h2 className="text-xl font-medium mb-6">Manage Series</h2>
      
      <div className="mb-10 bg-gray-50/50 p-6 rounded-xl border border-gray-100">
        <h3 className="text-sm font-semibold mb-4 uppercase tracking-wider text-gray-500">Add New Series</h3>
        <form action={createSeries} className="flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <select name="domainId" className="sm:w-1/3 px-3 py-2 border border-gray-200 rounded-md text-sm bg-white focus:outline-none focus:ring-2 focus:ring-black">
              {domains.map((d: any) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
            <input 
              type="text" 
              name="name" 
              placeholder="Series Name (e.g. System Design)" 
              className="flex-1 px-3 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-black"
              required
            />
          </div>
          <button type="submit" className="bg-gray-900 text-white px-5 py-2 rounded-md text-sm font-medium hover:bg-black transition-colors self-end sm:self-auto w-full sm:w-auto">
            Create Series
          </button>
        </form>
      </div>

      <div className="border border-gray-100 rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 border-b border-gray-100 text-gray-500">
            <tr>
              <th className="p-4 font-medium">Series Name</th>
              <th className="p-4 font-medium">Domain</th>
              <th className="p-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {series.map((s: any) => {
              const deleteAction = deleteSeries.bind(null, s.id);
              return (
                <tr key={s.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/30">
                  <td className="p-4 font-medium text-gray-900">{s.name}</td>
                  <td className="p-4 text-gray-500">{s.domain.name}</td>
                  <td className="p-4 text-right">
                    <form action={deleteAction}>
                      <button type="submit" className="text-red-500 hover:text-red-700 font-medium">Delete</button>
                    </form>
                  </td>
                </tr>
              )
            })}
            {series.length === 0 && (
              <tr><td colSpan={3} className="p-4 text-center text-gray-400">No series yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
