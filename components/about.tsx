export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-foreground">About</span>
            <span className="text-primary"> Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
              I'm an enthusiastic MCA graduate with hands-on experience in AI, NLP, and Generative AI development. My
              passion lies in building LLM-powered chatbots and optimizing AI systems for real-world applications.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              I'm passionate about leveraging AI tools to solve educational content creation, automation, and
              personalized learning experiences. Always seeking to contribute to innovative AI-driven solutions.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-background border border-border rounded-lg p-6 hover:border-primary transition-colors">
              <div className="text-3xl font-bold text-primary mb-2">3+</div>
              <p className="text-foreground/70">Projects Completed</p>
            </div>
            <div className="bg-background border border-border rounded-lg p-6 hover:border-accent transition-colors">
              <div className="text-3xl font-bold text-accent mb-2">80%</div>
              <p className="text-foreground/70">Efficiency Improved</p>
            </div>
            <div className="bg-background border border-border rounded-lg p-6 hover:border-primary transition-colors">
              <div className="text-3xl font-bold text-primary mb-2">2</div>
              <p className="text-foreground/70">Degrees Earned</p>
            </div>
            <div className="bg-background border border-border rounded-lg p-6 hover:border-accent transition-colors">
              <div className="text-3xl font-bold text-accent mb-2">10+</div>
              <p className="text-foreground/70">AI/ML Skills</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
