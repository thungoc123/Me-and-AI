import prisma from "@/lib/prisma"
import { createDomain, deleteDomain } from "../actions"

export default async function AdminDomains() {
  const domains = await prisma.domain.findMany({ include: { project: true } })
  const projects = await prisma.project.findMany() // Used for the select dropdown

  return (
    <div>
      <h2 className="text-xl font-medium mb-6">Manage Domains</h2>
      
      <div className="mb-10 bg-gray-50/50 p-6 rounded-xl border border-gray-100">
        <h3 className="text-sm font-semibold mb-4 uppercase tracking-wider text-gray-500">Add New Domain</h3>
        <form action={createDomain} className="flex flex-col sm:flex-row gap-3">
          <select name="projectId" className="px-3 py-2 border border-gray-200 rounded-md text-sm bg-white focus:outline-none focus:ring-2 focus:ring-black">
            {projects.map((p: any) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          <input 
            type="text" 
            name="name" 
            placeholder="Domain Name (e.g. Computer Science)" 
            className="flex-1 px-3 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-black"
            required
          />
          <button type="submit" className="bg-gray-900 text-white px-5 py-2 rounded-md text-sm font-medium hover:bg-black transition-colors">
            Create
          </button>
        </form>
      </div>

      <div className="border border-gray-100 rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 border-b border-gray-100 text-gray-500">
            <tr>
              <th className="p-4 font-medium">Domain Name</th>
              <th className="p-4 font-medium">Project</th>
              <th className="p-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {domains.map((d: any) => {
              const deleteAction = deleteDomain.bind(null, d.id);
              return (
                <tr key={d.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/30">
                  <td className="p-4 font-medium text-gray-900">{d.name}</td>
                  <td className="p-4 text-gray-500">{d.project.name}</td>
                  <td className="p-4 text-right">
                    <form action={deleteAction}>
                      <button type="submit" className="text-red-500 hover:text-red-700 font-medium">Delete</button>
                    </form>
                  </td>
                </tr>
              )
            })}
            {domains.length === 0 && (
              <tr><td colSpan={3} className="p-4 text-center text-gray-400">No domains yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
