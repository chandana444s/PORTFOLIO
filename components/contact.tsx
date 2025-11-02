"use client"

import type React from "react"

import { Mail, Linkedin, Github, MapPin, Phone } from "lucide-react"
import { useState } from "react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
    setFormData({ name: "", email: "", message: "" })
  }

  return (
    <section id="contact" className="py-20 px-4 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-foreground">Let's</span>
            <span className="text-primary"> Connect</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <p className="text-lg text-foreground/80 mb-8 leading-relaxed">
                I'm always interested in hearing about new projects and opportunities. Feel free to reach out if you'd
                like to collaborate or just say hello!
              </p>
            </div>

            <div className="space-y-6">
              <a
                href="mailto:chandanas4444@gmail.com"
                className="flex items-center gap-4 p-4 bg-background border border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-all"
              >
                <Mail className="text-primary flex-shrink-0" size={24} />
                <div>
                  <p className="text-sm text-foreground/60">Email</p>
                  <p className="font-semibold text-foreground">chandanas4444@gmail.com</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 bg-background border border-border rounded-lg">
                <MapPin className="text-primary flex-shrink-0" size={24} />
                <div>
                  <p className="text-sm text-foreground/60">Location</p>
                  <p className="font-semibold text-foreground">Kozhikode, Kerala</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              <a
                href="https://github.com/chandana444s"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-background border border-border rounded-lg flex items-center justify-center hover:border-primary hover:text-primary transition-all"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/chandana-s-821a502b2/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-background border border-border rounded-lg flex items-center justify-center hover:border-primary hover:text-primary transition-all"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:chandanas4444@gmail.com"
                className="w-12 h-12 bg-background border border-border rounded-lg flex items-center justify-center hover:border-primary hover:text-primary transition-all"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-foreground/40 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-foreground/40 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-foreground/40 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                placeholder="Your message..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all duration-200"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-20 pt-12 border-t border-border">
        <div className="text-center text-foreground/60 text-sm">
          <p>© 2025 Chandana S. All rights reserved.</p>
          <p className="mt-2">Crafted with passion for AI and innovation.</p>
        </div>
      </div>
    </section>
  )
}
