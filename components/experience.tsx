export default function Experience() {
  const experiences = [
    {
      title: "AI and Automation Intern",
      company: "Actionfi Technologies, UL Cyberpark",
      period: "03/2025 - 05/2025",
      description: [
        "Engineered AI-powered systems using Python and automation tools to optimize workflows, improving efficiency by ~60%",
        "Built data-driven systems for sentiment and intent detection, supporting decision-making processes",
        "Applied version control and cloud-ready deployment methods to ensure scalable, accurate solutions",
      ],
    },
  ]

  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-foreground">Experience</span>
            <span className="text-primary"> & Journey</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-lg p-8 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">{exp.title}</h3>
                  <p className="text-primary font-semibold">{exp.company}</p>
                </div>
                <span className="text-foreground/60 text-sm mt-2 md:mt-0">{exp.period}</span>
              </div>
              <ul className="space-y-3">
                {exp.description.map((item, i) => (
                  <li key={i} className="flex gap-3 text-foreground/80">
                    <span className="text-accent mt-1">▸</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
