export default function Page() {
  return (
        <div className="flex items-center justify-center py-16 bg-gray-50">
          <div className="flex flex-col items-center gap-6 p-8 rounded-xl shadow-lg bg-white">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">About</h1>
            <p className="text-gray-700 text-lg text-center max-w-md">
              This is the About page. Learn more about our project and team here.
            </p>
          </div>
        </div>
  );
}