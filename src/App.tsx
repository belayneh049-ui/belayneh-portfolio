import React from "react";

function App() {
  return (
    <div className="bg-gradient-to-br from-slate-900 via-black to-slate-900 text-white min-h-screen font-sans">
      {/* Navigation */}
      <header className="fixed top-0 left-0 w-full bg-slate-900/95 backdrop-blur-lg z-50 border-b border-slate-800 shadow-lg">
        <nav className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
              <span className="font-bold text-white">BT</span>
            </div>
            <h1 className="text-2xl font-bold text-white">Belayneh Takele</h1>
          </div>
          
          <ul className="hidden md:flex gap-10 text-slate-300 font-medium">
            {["Home", "About", "Skills", "Projects", "Contact"].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="relative hover:text-blue-400 transition-colors after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-blue-500 hover:after:w-full after:transition-all after:duration-300"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-40 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center min-h-screen">
        <div className="text-center md:text-left">
          <span className="inline-block px-4 py-2 bg-blue-500/20 text-blue-300 rounded-full text-sm font-bold mb-6">
            Accounting & Tech Enthusiast
          </span>
          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8">
            Bridging <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Finance</span> & <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Technology</span>
          </h1>
          <p className="text-xl text-slate-300 mb-10 leading-relaxed">
            I'm <span className="font-bold text-white">Belayneh Takele</span>, a 3rd-year Accounting & Finance student and passionate full-stack developer. I create digital solutions that merge financial expertise with modern web technologies.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-2xl shadow-blue-500/20 hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105"
            >
              🚀 View My Projects
            </a>
            <a
              href="#contact"
              className="border-2 border-slate-700 hover:border-blue-500 text-slate-300 hover:text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:bg-blue-500/10"
            >
              📞 Contact Me
            </a>
          </div>
        </div>
        
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-xl opacity-20"></div>
            {/* ⬇️ CHANGE THIS LINE - Replace "profile.jpg" with your actual photo filename ⬇️ */}
            <img
              src="/belayneh.jpg"
              alt="Belayneh Takele"
              className="relative w-48 h-48 md:w-64 md:h-64 rounded-full border-4 border-white/20 object-cover shadow-2xl hover:scale-105 transition-transform duration-500"
            />
            {/* ⬆️ CHANGE ABOVE LINE ⬆️ */}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-28 px-6 max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-10 text-center">
          <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">About Me</span>
        </h2>
        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-3xl p-10 shadow-xl">
          <p className="text-xl text-slate-300 leading-relaxed mb-6">
            As a <span className="font-bold text-white">senior Accounting & Finance student</span> at university, I've developed strong analytical and problem-solving skills. My journey into <span className="font-bold text-blue-300">web development</span> began with a desire to automate financial processes and create intuitive tools for data analysis.
          </p>
          <p className="text-xl text-slate-300 leading-relaxed">
            I believe the future of finance is digital, and I'm passionate about building applications that make <span className="font-bold text-purple-300">financial management accessible</span> to everyone. My unique combination of financial knowledge and technical skills allows me to create solutions that are both functionally robust and user-friendly.
          </p>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-28 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-center">
          <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Skills & Expertise</span>
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: "React", desc: "Frontend Development", color: "border-blue-500/30 hover:border-blue-500" },
            { name: "Redux Toolkit", desc: "State Management", color: "border-purple-500/30 hover:border-purple-500" },
            { name: "TypeScript", desc: "Type Safety", color: "border-blue-600/30 hover:border-blue-600" },
            { name: "Tailwind CSS", desc: "Styling", color: "border-cyan-500/30 hover:border-cyan-500" },
            { name: "Git & GitHub", desc: "Version Control", color: "border-gray-500/30 hover:border-gray-500" },
            { name: "Financial Analysis", desc: "Accounting", color: "border-green-500/30 hover:border-green-500" },
            { name: "Problem Solving", desc: "Analytical Thinking", color: "border-yellow-500/30 hover:border-yellow-500" },
            { name: "API Integration", desc: "Backend Connectivity", color: "border-pink-500/30 hover:border-pink-500" },
          ].map((skill) => (
            <div
              key={skill.name}
              className={`bg-slate-900/50 border ${skill.color} rounded-2xl p-6 text-center transition-all duration-300 hover:scale-105 hover:shadow-lg`}
            >
              <h3 className="text-xl font-bold mb-2 text-white">{skill.name}</h3>
              <p className="text-slate-400 text-sm">{skill.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-28 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-center">
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Featured Projects</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-10">
          {/* Project 1 */}
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 shadow-2xl hover:border-blue-500/50 transition-all duration-300 overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full -translate-y-16 translate-x-16 group-hover:scale-125 transition-transform duration-500"></div>
            <h3 className="text-2xl font-bold mb-4 text-white relative z-10">Advanced React Task Manager</h3>
            <p className="text-slate-300 mb-6 leading-relaxed relative z-10">
              A full-featured task management application built with modern React ecosystem. Features include real-time filtering, API integration, task validation, and a polished UI with skeleton loaders for optimal user experience.
            </p>
            <div className="flex flex-wrap gap-3 mb-6 relative z-10">
              {["React", "Redux Toolkit", "TypeScript", "Tailwind", "REST API"].map((tech) => (
                <span key={tech} className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm">
                  {tech}
                </span>
              ))}
            </div>
            <a 
              href="https://github.com/belayneh049-ui/task-manager-redux" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-blue-400 font-bold hover:text-blue-300 transition-colors relative z-10 group/link"
            >
              <span>View Source Code on GitHub</span>
              <span className="group-hover/link:translate-x-2 transition-transform">→</span>
            </a>
          </div>

          {/* Project 2 */}
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 shadow-2xl hover:border-purple-500/50 transition-all duration-300 overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full -translate-y-16 translate-x-16 group-hover:scale-125 transition-transform duration-500"></div>
            <h3 className="text-2xl font-bold mb-4 text-white relative z-10">Expense & Revenue Tracker</h3>
            <p className="text-slate-300 mb-6 leading-relaxed relative z-10">
              A financial management application designed for tracking expenses and revenues. Features transaction categorization, profit/loss visualization, budgeting tools, and automated financial report generation.
            </p>
            <div className="flex flex-wrap gap-3 mb-6 relative z-10">
              {["React", "Chart.js", "Node.js", "Express", "MongoDB"].map((tech) => (
                <span key={tech} className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">
                  {tech}
                </span>
              ))}
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-bold text-white shadow-lg">
              <span>🚀 Coming Soon</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <footer id="contact" className="py-20 px-6 bg-slate-900/70 border-t border-slate-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Get In Touch</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300">
              <div className="text-3xl mb-4">📧</div>
              <h3 className="text-xl font-bold mb-2">Email</h3>
              <a 
                href="mailto:belayneh049@gmail.com" 
                className="text-blue-300 hover:text-blue-200 transition-colors text-lg"
              >
                belayneh049@gmail.com
              </a>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-300">
              <div className="text-3xl mb-4">📱</div>
              <h3 className="text-xl font-bold mb-2">Phone</h3>
              <p className="text-cyan-300 text-lg">+251 960 102 249</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold mb-8 text-white">Connect With Me</h3>
            <div className="flex justify-center gap-4 flex-wrap">
              <a 
                href="https://github.com/belayneh049-ui/task-manager-redux" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-6 py-3 bg-slate-800 text-white font-bold rounded-xl hover:bg-slate-700 transition-all duration-300 hover:scale-105"
              >
                <span>🐙</span>
                <span>GitHub</span>
              </a>
              <a 
                href="https://t.me/belay0321" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-6 py-3 bg-slate-800 text-white font-bold rounded-xl hover:bg-blue-500 transition-all duration-300 hover:scale-105"
              >
                <span>✈️</span>
                <span>Telegram</span>
              </a>
              <a 
                href="https://instagram.com/belay0321" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-6 py-3 bg-slate-800 text-white font-bold rounded-xl hover:bg-pink-500 transition-all duration-300 hover:scale-105"
              >
                <span>📸</span>
                <span>Instagram</span>
              </a>
              <a 
                href="https://facebook.com/belay0321" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-6 py-3 bg-slate-800 text-white font-bold rounded-xl hover:bg-blue-600 transition-all duration-300 hover:scale-105"
              >
                <span>👤</span>
                <span>Facebook</span>
              </a>
            </div>
          </div>

          <p className="text-slate-500 text-sm mt-10 pt-6 border-t border-slate-800">
            © {new Date().getFullYear()} Belayneh Takele. Bridging financial expertise with modern technology.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;