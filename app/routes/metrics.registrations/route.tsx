import { useLoaderData } from "@remix-run/react";
import { Pokemon } from "~/db/models";

export async function loader() {
  const registrations = await Pokemon.getRegistrations();
  return registrations;
}

export default function Page() {
  const data = useLoaderData<typeof loader>();
  return (
    <div className="flex flex-col items-center justify-center">
      <h1 className="text-2xl font-bold mb-4">Registrations</h1>
      <p className="text-2xl font-bold">{data.length}</p>
      <ul>
        {data.map((registration) => (
          <li key={registration.id}>{registration.pokemon} - {registration.createdAt.toLocaleDateString()} - {registration.createdAt.toLocaleTimeString()}</li>
        ))}
      </ul>
    </div>
  )
}