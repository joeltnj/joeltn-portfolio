function Skills() {
  return (
    <section
      id="skills"
      className="min-h-screen bg-gray-950 text-white px-6 py-16 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-5xl">

        <h2 className="mb-10 text-2xl font-bold md:text-3xl">
          Skills
        </h2>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">

          <div className="rounded-lg border border-gray-800 p-4 text-center">
            Docker
          </div>

          <div className="rounded-lg border border-gray-800 p-4 text-center">
            Docker Swarm
          </div>

          <div className="rounded-lg border border-gray-800 p-4 text-center">
            GitHub Actions
          </div>

          <div className="rounded-lg border border-gray-800 p-4 text-center">
            Linux
          </div>

          <div className="rounded-lg border border-gray-800 p-4 text-center">
            React
          </div>

          <div className="rounded-lg border border-gray-800 p-4 text-center">
            Python
          </div>

          <div className="rounded-lg border border-gray-800 p-4 text-center">
            PostgreSQL
          </div>

          <div className="rounded-lg border border-gray-800 p-4 text-center">
            Kubernetes
          </div>

        </div>

      </div>
    </section>
  )
}

export default Skills