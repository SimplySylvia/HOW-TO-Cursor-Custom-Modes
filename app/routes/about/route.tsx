export default function Page() {
  return (
        <div className="flex h-screen items-center justify-center bg-white dark:bg-gray-950">
          <div className="flex flex-col items-center gap-6 p-8 rounded-xl shadow-lg bg-gray-50 dark:bg-gray-900">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">About</h1>
            <p className="text-gray-600 dark:text-gray-300 text-lg text-center max-w-md">
              This is the About page. Learn more about our project and team here.
            </p>
          </div>
        </div>
  );
}