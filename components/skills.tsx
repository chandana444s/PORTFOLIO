export default function Skills() {
  const skillCategories = [
    {
      category: "Prompt Engineering",
      skills: ["LLaMA 2", "Mistral", "Prompt Optimization", "Fine-tuning"],
      gradient: "from-purple-500 to-pink-500",
    },
    {
      category: "AI/ML & NLP",
      skills: ["Text Classification", "Sentiment Analysis", "Context-aware Chatbots", "OpenAI API"],
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      category: "Generative AI Tools",
      skills: ["LangChain", "Ollama", "LLaMA 2", "OpenAI API"],
      gradient: "from-pink-500 to-purple-500",
    },
    {
      category: "Programming",
      skills: ["Python", "SQL", "OOP", "REST APIs"],
      gradient: "from-purple-500 to-blue-500",
    },
    {
      category: "Frameworks & Libraries",
      skills: ["TensorFlow", "Scikit-learn", "Pandas", "NumPy"],
      gradient: "from-cyan-500 to-blue-500",
    },
    {
      category: "Deployment",
      skills: ["Firebase", "Cloud Deployment", "API Integration", "Version Control"],
      gradient: "from-pink-500 to-cyan-500",
    },
  ]

  return (
    <section id="skills" className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl md:text-6xl font-black mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
              Technical Skills
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 via-cyan-600 to-purple-600 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${category.gradient} p-0.5 rounded-2xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 skill-card`}
            >
              <div className="bg-white rounded-2xl p-6">
                <h3 className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-4">
                  {category.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-50 border-2 border-gray-200 rounded-full text-sm text-gray-700 font-semibold hover:border-purple-400 hover:text-purple-600 transition-all"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-2xl p-0.5">
          <div className="bg-white rounded-2xl p-8">
            <h3 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-8">
              Certifications
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex items-start gap-4 p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border-2 border-purple-200 certification-card">
                <div className="w-3 h-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-bold text-gray-900">LinkedIn Learning - What Is Generative AI?</p>
                  <p className="text-gray-600 text-sm font-medium">Generative AI Tools & AI Fundamentals</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border-2 border-blue-200 certification-card">
                <div className="w-3 h-3 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-bold text-gray-900">Complete AI & Data Science Master Learning Bootcamp</p>
                  <p className="text-gray-600 text-sm font-medium">Udemy - Comprehensive AI & ML Training</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
