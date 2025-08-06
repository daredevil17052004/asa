import React from 'react'
import { Server,
    Users,
    Code,
    Award,
    achievements,
 } from 'lucide-react'

const AboutSection = () => {

      const achievements = [
        {
          title: "AWS Certified Solutions Architect",
          organization: "Amazon Web Services",
          date: "2024",
          icon: "🏆"
        },
        {
          title: "Winner - National DevOps Hackathon",
          organization: "DevOps India",
          date: "2024",
          icon: "🥇"
        },
        {
          title: "Google Cloud Professional DevOps Engineer",
          organization: "Google Cloud",
          date: "2023",
          icon: "☁️"
        },
        {
          title: "Best Technical Content Creator",
          organization: "Dev Community Awards",
          date: "2023",
          icon: "✍️"
        }
      ];
      

    return (
        <section id="about" className="py-20 px-6">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
                    About Me
                </h2>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-8">
                        <h3 className="text-2xl font-bold mb-6 text-emerald-300">My Journey</h3>
                        <p className="text-gray-300 leading-relaxed mb-6">
                            Currently pursuing my Bachelor's in Technology at JECRC University, I'm passionate about bridging the gap between development and operations. My journey in DevOps started with a curiosity about automation and has evolved into a deep understanding of cloud infrastructure and developer advocacy.
                        </p>
                        <p className="text-gray-300 leading-relaxed">
                            As a Developer Relations enthusiast, I love creating content, speaking at events, and helping fellow developers navigate the complex world of modern software deployment and infrastructure management.
                        </p>

                        <div className="mt-8 grid grid-cols-2 gap-4">
                            <div className="text-center p-4 backdrop-blur-md bg-white/10 rounded-xl border border-white/10">
                                <div className="text-2xl font-bold text-emerald-400">50+</div>
                                <div className="text-sm text-gray-400">Projects Completed</div>
                            </div>
                            <div className="text-center p-4 backdrop-blur-md bg-white/10 rounded-xl border border-white/10">
                                <div className="text-2xl font-bold text-blue-400">10K+</div>
                                <div className="text-sm text-gray-400">Developers Reached</div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-6">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg">
                                    <Server className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-semibold">DevOps Expertise</h4>
                                    <p className="text-gray-400">Infrastructure automation & cloud architecture</p>
                                </div>
                            </div>
                        </div>

                        <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-6">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg">
                                    <Users className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-semibold">Developer Relations</h4>
                                    <p className="text-gray-400">Community building & technical content creation</p>
                                </div>
                            </div>
                        </div>

                        <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-6">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-lg">
                                    <Code className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-semibold">Full Stack Development</h4>
                                    <p className="text-gray-400">Modern web technologies & frameworks</p>
                                </div>
                            </div>
                        </div>

                        {/* Achievements */}
                        <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-6">
                            <h4 className="text-xl font-semibold mb-4 flex items-center gap-2">
                                <Award className="w-5 h-5 text-yellow-400" />
                                Recent Achievements
                            </h4>
                            <div className="space-y-3">
                                {achievements.slice(0, 2).map((achievement, index) => (
                                    <div key={index} className="flex items-center gap-3 p-3 backdrop-blur-md bg-white/5 rounded-lg border border-white/10">
                                        <span className="text-2xl">{achievement.icon}</span>
                                        <div>
                                            <div className="font-medium text-sm">{achievement.title}</div>
                                            <div className="text-xs text-gray-400">{achievement.organization} • {achievement.date}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AboutSection