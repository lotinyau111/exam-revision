import { subjects } from "@/data/subjects";
import Image from "next/image";
import Link from "next/link";



export default function Home() {


  return (
    <main className="min-h-screen bg-blue-50 p-10">
      <h1 className="text-5xl font-bold text-center mb-8">
        Revision Hub
      </h1>

      <p className="text-center text-gray-600 mb-10">
        Choose a subject to start revising
      </p>

      <div className="grid grid-cols-2 gap-4 max-w-3xl mx-auto">
        {Object.entries(subjects).map(([code, subject]) => (
          <Link
            key={code}
            href={`/subject/${code}`}
            className="bg-white p-6 rounded-xl shadow hover:bg-blue-100 transition"
          >
            <h2 className="font-bold text-lg">
              {code}
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              {subject.name}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}
