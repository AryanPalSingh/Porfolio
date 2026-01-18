import { useState } from 'react'

interface Job {
  company: string
  role: string
  period: string
  description: string[]
  technologies: string[]
}

const Experience = () => {
  const [activeTab, setActiveTab] = useState(0)

  const jobs: Job[] = [
    {
      company: 'Company Name',
      role: 'Senior Software Engineer',
      period: '2022 — Present',
      description: [
        'Developed and maintained web applications using React, TypeScript, and Node.js',
        'Collaborated with cross-functional teams to deliver high-quality software solutions',
        'Mentored junior developers and conducted code reviews',
        'Improved application performance and user experience',
      ],
      technologies: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Next.js'],
    },
    {
      company: 'Previous Company',
      role: 'Software Engineer',
      period: '2020 — 2022',
      description: [
        'Built responsive web applications using modern JavaScript frameworks',
        'Worked on RESTful APIs and database design',
        'Participated in agile development processes',
      ],
      technologies: ['JavaScript', 'React', 'Python', 'PostgreSQL'],
    },
    {
      company: 'Another Company',
      role: 'Junior Developer',
      period: '2018 — 2020',
      description: [
        'Assisted in developing and maintaining web applications',
        'Learned best practices in software development',
        'Contributed to team projects and codebase',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
    },
  ]

  return (
    <section id="experience" className="py-20 px-6 sm:px-8 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 flex items-center">
          <span className="text-green text-xl sm:text-2xl mr-4">02.</span>
          Where I've Worked
        </h2>
        <div className="mt-12">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Tab List */}
            <div className="flex md:flex-col overflow-x-auto md:overflow-x-visible border-b md:border-b-0 md:border-l border-lightest-navy">
              {jobs.map((job, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`px-4 py-2 text-left whitespace-nowrap border-b-2 md:border-b-0 md:border-l-2 transition-colors ${
                    activeTab === index
                      ? 'border-green text-green bg-green-tint'
                      : 'border-transparent text-slate hover:text-green hover:bg-lightest-navy/50'
                  }`}
                >
                  {job.company}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="flex-1">
              {jobs[activeTab] && (
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {jobs[activeTab].role}{' '}
                    <span className="text-green">@ {jobs[activeTab].company}</span>
                  </h3>
                  <p className="text-sm text-dark-slate mb-6 mt-1">
                    {jobs[activeTab].period}
                  </p>
                  <ul className="space-y-3">
                    {jobs[activeTab].description.map((item, index) => (
                      <li key={index} className="text-light-slate flex items-start">
                        <span className="text-green mr-4 mt-1">▹</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-3 mt-6">
                    {jobs[activeTab].technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="text-xs text-green bg-green-tint px-3 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience

