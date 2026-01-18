const Contact = () => {
  return (
    <section id="contact" className="py-20 px-6 sm:px-8 lg:px-12">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-green font-mono text-sm mb-4">05. What's Next?</p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
          Get In Touch
        </h2>
        <p className="text-lg text-dark-slate max-w-2xl mx-auto mb-8">
          I'm currently looking for new opportunities, my inbox is always open.
          Whether you have a question or just want to say hi, I'll try my best
          to get back to you!
        </p>
        <a
          href="mailto:your.email@example.com"
          className="inline-block border-2 border-green text-green px-8 py-4 rounded hover:bg-green-tint transition-all"
        >
          Say Hello
        </a>
      </div>
    </section>
  )
}

export default Contact

