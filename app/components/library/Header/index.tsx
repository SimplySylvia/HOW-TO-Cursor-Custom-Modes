import { Link } from "@remix-run/react";

export default function Header() { 
  return <header className="flex flex-col justify-between items-center bg-blue-700 text-white p-2">
          <h1 className="text-2xl font-bold">Poke-fun!</h1>
          <nav>
            <ul className="flex gap-4">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/pokedex">Pokedex</Link></li>
              <li><Link to="/register">Register</Link></li>
              <li><Link to="/metrics">Metrics</Link></li>
            </ul>
          </nav>
        </header>
}