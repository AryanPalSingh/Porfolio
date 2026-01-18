interface Article {
  title: string
  description: string
  date: string
  link: string
  icon?: string
}

const Writing = () => {
  const articles: Article[] = [
    {
      title: '5 Common Accessibility Pitfalls and How to Avoid Them',
      description:
        'A comprehensive guide to web accessibility best practices and common mistakes developers make.',
      date: '2024',
      link: '#',
      icon: '♿',
    },
    {
      title: 'Integrating Algolia Search with WordPress Multisite',
      description:
        'Learn how to implement Algolia search functionality in a WordPress multisite environment.',
      date: '2020',
      link: '#',
      icon: '🔍',
    },
    {
      title: 'Building a Headless Mobile App CMS From Scratch',
      description:
        'A deep dive into creating a custom headless CMS for mobile applications.',
      date: '2019',
      link: '#',
      icon: '📱',
    },
  ]

  return (
    <section id="writing" className="py-20 px-6 sm:px-8 lg:px-12">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 flex items-center">
          <span className="text-green text-xl sm:text-2xl mr-4">04.</span>
          Writing
        </h2>
        <div className="mt-12 space-y-6">
          {articles.map((article, index) => (
            <a
              key={index}
              href={article.link}
              className="block group p-6 bg-lightest-navy rounded-lg hover:bg-light-navy transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    {article.icon && (
                      <span className="text-2xl">{article.icon}</span>
                    )}
                    <h3 className="text-xl font-semibold text-white group-hover:text-green transition-colors">
                      {article.title}
                    </h3>
                  </div>
                  <p className="text-light-slate mb-3">{article.description}</p>
                  <p className="text-sm text-dark-slate">{article.date}</p>
                </div>
                <svg
                  className="w-5 h-5 text-light-slate group-hover:text-green group-hover:translate-x-1 transition-all"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Writing

