function Hero() {
  return (
    <section className="min-h-screen flex items-center bg-gray-950 text-white px-6 md:px-12 lg:px-20">
      <div className="max-w-3xl">
        <p className="mb-2 text-sm text-green-400 md:text-base">
          Hi, my name is
        </p>

        <h1 className="mb-3 text-3xl font-bold leading-tight md:text-5xl lg:text-6xl">
          Joel Tuzolana Nziazi
        </h1>

        <h2 className="mb-4 text-xl text-gray-400 md:text-3xl">
          DevOps & Cloud Engineer
        </h2>

        <p className="max-w-md text-sm text-gray-400 md:max-w-2xl md:text-lg">
          I build containerized applications and automate deployments
          using Docker, CI/CD and cloud technologies.
        </p>
      </div>
    </section>
  )
}

export default Hero