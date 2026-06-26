import Navbar from "../components/Navbar";
import Button from "../components/Button";
import Card from "../components/Card";

function Landing() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="mx-auto max-w-6xl px-8 py-16">
        <section className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="mb-4 inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
              Hackathon Practice Project
            </p>

            <h1 className="text-4xl font-extrabold leading-tight text-slate-900 md:text-5xl">
              Create A Smart Study Plan In Seconds
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Enter your syllabus, exam date, weak topics, and daily study hours.
              Get a simple day-wise study plan instantly.
            </p>

            <div className="mt-8 flex gap-4">
              <Button>Create My Plan</Button>

              <button className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white">
                View Demo
              </button>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-xl">
            <h2 className="text-xl font-bold text-slate-900">
              Today's Study Plan
            </h2>

            <div className="mt-6 space-y-4">
              <Card
                title="DBMS Normalization"
                description="Revise 1NF, 2NF, 3NF and solve 10 practice questions."
              />

              <Card
                title="Operating System Deadlocks"
                description="Study deadlock conditions, prevention, avoidance, and Banker's algorithm."
              />
                <Card
                title="Computer Networks"
                description="Revise OSI model, TCP/IP, routing, and subnetting basics."
                />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Landing;