const About = () => {
  return (
    <section id="about" className="py-20 px-6 sm:px-8 lg:px-12">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 flex items-center">
          <span className="text-green text-xl sm:text-2xl mr-4">01.</span>
          About Me
        </h2>
        <div className="grid md:grid-cols-2 gap-8 mt-12">
          <div className="text-light-slate space-y-4">
            <p>
              Hello! I'm a software engineer based in [Your Location], who
              enjoys building things that live on the internet. I develop
              exceptional websites and applications, everything from user
              interfaces to APIs.
            </p>
            <p>
              Shortly after graduating from [Your University], I joined the
              engineering team at [Company Name] where I work on a wide variety
              of interesting and meaningful projects on a daily basis.
            </p>
            <p>Here are a few technologies I've been working with recently:</p>
            <ul className="grid grid-cols-2 gap-2 mt-4 list-disc list-inside text-green">
              <li>JavaScript (ES6+)</li>
              <li>TypeScript</li>
              <li>React</li>
              <li>Node.js</li>
              <li>Next.js</li>
              <li>Python</li>
            </ul>
          </div>
          <div className="relative mt-8 md:mt-0">
            <div className="relative w-full max-w-sm mx-auto">
              <div className="absolute inset-0 border-2 border-green rounded-lg transform rotate-6 hover:rotate-3 transition-transform"></div>
              <div className="relative bg-lightest-navy rounded-lg p-2">
                <div className="bg-navy rounded-lg aspect-square flex items-center justify-center">
                  <div className="w-full h-full bg-gradient-to-br from-green/20 to-navy rounded-lg flex items-center justify-center text-6xl">
                    👨‍💻
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

