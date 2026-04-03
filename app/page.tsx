import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center">
      <div className="bg-gray-800 p-10 rounded-lg shadow-lg w-96 text-center">
        <h1 className="text-3xl font-bold text-white mb-2">SecureBank</h1>
        <p className="text-gray-400 mb-8">Your trusted banking partner</p>
        <Link href="/login">
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded mb-4">
            Login
          </button>
        </Link>
        <Link href="/feedback">
          <button className="w-full bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-4 rounded">
            Leave Feedback
          </button>
        </Link>
      </div>
    </div>
  );
}