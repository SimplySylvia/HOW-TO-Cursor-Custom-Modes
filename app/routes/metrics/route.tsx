import { Outlet, Link } from "@remix-run/react";


export default function Page() {
  return (
    <div className="flex flex-col items-center justify-center">
      <h1 className="text-2xl font-bold mb-4">Metrics</h1>
      <nav className="flex gap-4 mb-4">
        <ul className="flex gap-4">
          <li className="bg-blue-500 text-white p-2 rounded-md"><Link to="/metrics">Home</Link></li>
          <li className="bg-blue-500 text-white p-2 rounded-md"><Link to="/metrics/pokedex">Pokemon Count</Link></li>
          <li className="bg-blue-500 text-white p-2 rounded-md"><Link to="/metrics/registrations">Registrations</Link></li>
        </ul>
      </nav>
      <Outlet />
    </div>
  )
}