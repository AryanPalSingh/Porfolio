const Hero = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const element = document.querySelector('#about')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="min-h-screen flex items-center justify-center px-6 sm:px-8 lg:px-12 pt-20">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-green font-mono text-sm mb-4">Hi, my name is</p>
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-4">
          Your Name.
        </h1>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-light-slate mb-6">
          I build things for the web.
        </h2>
        <p className="text-lg sm:text-xl text-dark-slate max-w-2xl mx-auto mb-8">
          I'm a software engineer specializing in building (and occasionally
          designing) exceptional digital experiences. Currently, I'm focused on
          building accessible, human-centered products.
        </p>
        <a
          href="#about"
          onClick={handleScroll}
          className="inline-block border-2 border-green text-green px-8 py-4 rounded hover:bg-green-tint transition-all"
        >
          Check out my work!
        </a>
      </div>
    </section>
  )
}

export default Hero

