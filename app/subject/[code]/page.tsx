import { subjects } from "@/data/subjects";
import { notFound } from "next/navigation";
import Link from "next/link";
import NotFound from "@/app/non-found";

export async function generateStaticParams() {
  return Object.keys(subjects).map((code) => ({
    code,
  }));
}

export default async function SubjectPage({
    params,
}: {
    params: Promise<{ code: string }>;
}) {
    const { code } = await params;

    const subject =
        subjects[code as keyof typeof subjects];

    if (!subject) {
         return <NotFound />;
    }

    return (
        <main className="min-h-screen bg-slate-50">
            <div className="max-w-5xl mx-auto p-10">

                <h1 className="text-5xl font-bold text-center mb-2">
                    {subject.name} ({code})
                </h1>

                <p className="text-center text-slate-500 mb-8">

                </p>


                <p className="text-center text-gray-500 mb-10">
                    Choose a revision activity
                </p>

                <div className="grid md:grid-cols-3 gap-6">

                    <Link
                        href={`/subject/${code}/notes`}
                        className="bg-blue-500 text-white rounded-2xl p-8 shadow-lg hover:bg-blue-600 transition text-center"
                    >
                        <div className="text-5xl mb-4">📚</div>

                        <h2 className="text-xl font-semibold">
                            Course Notes
                        </h2>

                        <p className="mt-2 text-blue-100 text-sm">
                            View notes by topic
                        </p>
                    </Link>

                    <Link
                        href={`/subject/${code}/flashcards`}
                        className="bg-green-500 text-white rounded-2xl p-8 shadow-lg hover:bg-green-600 transition text-center"
                    >
                        <div className="text-5xl mb-4">🃏</div>

                        <h2 className="text-xl font-semibold">
                            Flashcards
                        </h2>

                        <p className="mt-2 text-green-100 text-sm">
                            Memorise key concepts
                        </p>
                    </Link>

                    <Link
                        href={`/subject/${code}/quiz`}
                        className="bg-purple-500 text-white rounded-2xl p-8 shadow-lg hover:bg-purple-600 transition text-center"
                    >
                        <div className="text-5xl mb-4">✅</div>

                        <h2 className="text-xl font-semibold">
                            Quiz
                        </h2>

                        <p className="mt-2 text-purple-100 text-sm">
                            Test your knowledge
                        </p>
                    </Link>

                </div>

            </div>
        </main>
    );
}