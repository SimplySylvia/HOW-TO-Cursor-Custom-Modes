import type { MetaFunction } from "@remix-run/node";

export const meta: MetaFunction = () => {
  return [
    { title: "Cursor Custom Modes" },
    { name: "description", content: "Learning Cursor Custom Modes" },
  ];
};

export default function Index() {
  return (
    <div className="flex items-center justify-center py-16">
      <div className="flex flex-col items-center gap-16">
        <header className="flex flex-col items-center gap-9">
          <h1 className="leading text-2xl font-bold text-gray-900">
            Cursor Custom Modes
          </h1>
        </header>
      </div>
    </div>
  );
}

