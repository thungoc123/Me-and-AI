import { login } from './actions'

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams;
  const isError = params?.error === '1';

  return (
    <div className="flex justify-center mt-10 sm:mt-20">
      <div className="w-full max-w-sm p-8 border border-gray-100 rounded-xl bg-gray-50/50">
        <h1 className="text-2xl font-semibold mb-6">Admin Login</h1>
        
        {isError && (
          <div className="mb-4 text-sm text-red-500 bg-red-50 p-3 rounded-md border border-red-100">
            Invalid password
          </div>
        )}

        <form action={login} className="flex flex-col gap-4">
          <input 
            type="password" 
            name="password" 
            placeholder="Enter admin password" 
            autoFocus
            required
            className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
          />
          <button type="submit" className="bg-gray-900 text-white px-5 py-2 rounded-md font-medium hover:bg-black transition-colors">
            Login
          </button>
        </form>
      </div>
    </div>
  )
}
