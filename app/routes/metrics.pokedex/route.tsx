import { useLoaderData } from "@remix-run/react";
import { Pokemon } from "~/db/models";

export async function loader() {
  const count = await Pokemon.count();
  return count;
}

export default function Page() {
  const data = useLoaderData<typeof loader>();
  return (
    <div className="flex flex-col items-center justify-center">
      <h1 className="text-2xl font-bold mb-4">Pokemon Count</h1>
      <p className="text-2xl font-bold">{data}</p>
    </div>
  )
}