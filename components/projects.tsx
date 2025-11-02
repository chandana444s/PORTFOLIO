import { ExternalLink, Github, Link } from "lucide-react"

export default function Projects() {
  const projects = [
    {
      title: "Mental Health Support Chatbot",
      period: "03/2025 - 06/2025",
      description:
        "Designed a context-aware chatbot with structured intent handling and fallback logic, ensuring accuracy in multi-turn interactions.",
      highlights: [
        "Cloud-scalable architecture for reliable production deployment",
        "Attention to detail and process management",
      ],
      tags: ["LLMs", "Chatbot", "NLP", "Cloud Deployment"],
      gradient: "from-purple-500 to-pink-500",
      bgGradient: "from-purple-50 to-pink-50",
      github: "https://github.com/chandana444s/mental_health_chatbot",
    },
    {
      title: "Fashion MNIST Image Classifier",
      period: "02/2025 - 05/2025",
      description:
        "Built and trained CNN models achieving 90% accuracy on classification tasks with advanced data preprocessing techniques.",
      highlights: [
        "Data preprocessing and normalization for consistent results",
        "Strong analytical and problem-solving skills",
      ],
      tags: ["CNN", "Deep Learning", "TensorFlow", "Computer Vision"],
      gradient: "from-blue-500 to-cyan-500",
      bgGradient: "from-blue-50 to-cyan-50",
      github: "https://github.com/chandana444s/Fashion-mnist-image-classifier",
      Details: "https://fashion-mnist-image-classifier-dkx5.onrender.com/"
    },
    {
      title: "Eye Disease Detection System",
      period: "07/2024 - 12/2024",
      description:
        "Developed AI system to detect eye conditions from fundus images with 90% accuracy while reducing processing time by 35%.",
      highlights: ["Efficient handling of large datasets", "Demonstrated efficiency in processing optimization"],
      tags: ["Medical AI", "Image Processing", "Deep Learning", "Healthcare"],
      gradient: "from-pink-500 to-purple-500",
      bgGradient: "from-pink-50 to-purple-50",
    },
  ]

  return (
    <section id="projects" className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl md:text-6xl font-black mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
              Featured Projects
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group bg-gradient-to-br ${project.bgGradient} border-2 border-gray-200 rounded-2xl overflow-hidden hover:border-purple-400 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-200 transform hover:scale-105`}
            >
              <div className={`h-3 bg-gradient-to-r ${project.gradient}`}></div>

              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-black text-gray-900 mb-2">{project.title}</h3>
                    <p className="text-gray-600 text-sm font-semibold">{project.period}</p>
                  </div>
                </div>

                <p className="text-gray-700 mb-6 leading-relaxed font-medium">{project.description}</p>

                <div className="mb-6 space-y-2">
                  {project.highlights.map((highlight, i) => (
                    <div key={i} className="flex gap-2 text-gray-700 text-sm font-medium">
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 font-bold">
                        ✓
                      </span>
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className={`px-4 py-2 bg-gradient-to-r ${project.gradient} text-white rounded-full text-xs font-bold`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${project.gradient} text-white rounded-lg hover:shadow-lg transition-all text-sm font-bold`}
                    >
                      <Github size={16} />
                      Code
                    </a>
                  )}
                  {project.Details && (
                    <a
                      href={project.Details}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${project.gradient} text-white rounded-lg hover:shadow-lg transition-all text-sm font-bold`}
                    >
                      <Link size={16} />
                      Details
                    </a>
                  )}

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
