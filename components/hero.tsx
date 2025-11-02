"use client"

import { ChevronDown } from "lucide-react"
import { useEffect, useState } from "react"
import Image from "next/image"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-4 relative overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-black text-gray-100">
      {/* Elegant glowing orbs for AI vibe */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-96 h-96 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.25),transparent_60%)] blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-[radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.25),transparent_70%)] blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 w-80 h-80 bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.15),transparent_70%)] blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="flex flex-col lg:flex-row items-center justify-center gap-12 mb-12">
            {/* Profile Photo */}
            <div className="flex-shrink-0">
              <div className="relative w-64 h-64 md:w-80 md:h-80">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-3xl blur-2xl opacity-30"></div>
                <div className="relative w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl overflow-hidden border-2 border-gray-700 shadow-2xl flex items-center justify-center">
                  <Image
                    src="/photo.jpeg"
                    alt="Chandana S"
                    width={320}
                    height={320}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Name and Title */}
            <div className="text-center lg:text-left flex-1">
              <h2 className="text-5xl md:text-6xl font-black mb-4 text-white">CHANDANA S</h2>
              <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 via-purple-400 to-cyan-400">
                  AI Engineer
                </span>
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">
                  & ML Innovator
                </span>
              </h1>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a
                  href="#projects"
                  className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] transition-all duration-300 transform hover:scale-105"
                >
                  View My Projects
                </a>
                <a
                  href="#contact"
                  className="px-8 py-4 border-2 border-purple-500 text-purple-400 rounded-xl font-bold hover:bg-purple-950/20 transition-all duration-300"
                >
                  Let's Connect
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown size={40} className="text-purple-400" />
        </div>
      </div>
    </section>
  )
}
