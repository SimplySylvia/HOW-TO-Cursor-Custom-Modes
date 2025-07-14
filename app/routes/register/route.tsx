import { ActionFunctionArgs, redirect } from "@remix-run/node";
import { Pokemon } from "~/db/models";

export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const pokemon = formData.get("pokemon");
  await Pokemon.create(pokemon as string);
  return redirect("/pokedex");
}

export default function Page() {
  return (
    <div className="max-w-[500px] mx-auto">
      <h1 className="text-2xl font-bold mb-4">Register</h1>
      <form method="post">
        <div className="flex">
          <input
            type="text"
            name="pokemon"
            placeholder="Enter a pokemon name"
            className="border border-gray-300 border-r-0 rounded-l-md rounded-r-none p-2 focus:outline-none"
          />
          <button
            className="bg-blue-500 hover:bg-blue-600 text-white border border-gray-300 border-l-0 rounded-r-md rounded-l-none p-2"
            type="submit"
          >
            submit
          </button>
        </div>
      </form>
    </div>
  )
}