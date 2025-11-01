import Image from "next/image";
import { Github, Linkedin, Mail, ExternalLink } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Tony Ling</h1>
          <div className="flex gap-6">
            <a href="#about" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">About</a>
            <a href="#experience" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">Experience</a>
            <a href="#projects" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">Projects</a>
            <a href="#contact" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 pt-32 pb-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-lg text-slate-600 dark:text-slate-400 font-medium">Hello, I'm</p>
              <h1 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white">
                Tony Ling
              </h1>
              <p className="text-2xl md:text-3xl text-slate-600 dark:text-slate-400">
                Venture Partner at SparkLabs Taipei
              </p>
            </div>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              Venture Partner with extensive experience in startup acceleration, board leadership, 
              and private equity. Based in Burlingame, California, with a focus on helping 
              entrepreneurs build global companies.
            </p>
            <div className="flex gap-4 pt-4">
              <a 
                href="#contact" 
                className="px-8 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-medium hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors"
              >
                Get in touch
              </a>
              <a 
                href="#projects" 
                className="px-8 py-3 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-full font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                View work
              </a>
            </div>
            <div className="flex gap-4 pt-4">
              <a href="https://www.linkedin.com/in/tony-ling-577b3a6/" target="_blank" rel="noopener noreferrer" className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                <Linkedin size={24} />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                <Github size={24} />
              </a>
              <a href="mailto:contact@tonyling.com" className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                <Mail size={24} />
              </a>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="relative w-80 h-80 rounded-full overflow-hidden border-8 border-white dark:border-slate-800 shadow-2xl">
              <Image
                src="/portfolio_picture.jpg"
                alt="Tony Ling"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-8">About Me</h2>
          <div className="space-y-4 text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            <p>
              I'm a Venture Partner at SparkLabs Taipei, a premier startup accelerator focused on helping 
              entrepreneurs build companies with global reach. With a background spanning private equity, 
              board leadership, and executive management, I bring deep experience in scaling businesses 
              and creating value.
            </p>
            <p>
              My career includes serving as Managing Director at Silver Lake Partners, President of iQ License, 
              and board positions at leading companies including GoDaddy.com and IPC Systems. I'm passionate 
              about working with founders and helping them navigate the challenges of building successful companies.
            </p>
          </div>
          
          {/* Skills */}
          <div className="mt-12">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Skills & Expertise</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl">
                <h4 className="font-bold text-slate-900 dark:text-white mb-3">Investment & Strategy</h4>
                <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                  <li>• Venture Capital</li>
                  <li>• Private Equity</li>
                  <li>• Deal Structuring</li>
                  <li>• Portfolio Management</li>
                  <li>• Strategic Planning</li>
                </ul>
              </div>
              <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl">
                <h4 className="font-bold text-slate-900 dark:text-white mb-3">Leadership</h4>
                <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                  <li>• Board Governance</li>
                  <li>• Executive Management</li>
                  <li>• Team Building</li>
                  <li>• Startup Mentorship</li>
                  <li>• Business Development</li>
                </ul>
              </div>
              <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl">
                <h4 className="font-bold text-slate-900 dark:text-white mb-3">Industries</h4>
                <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                  <li>• Technology</li>
                  <li>• E-commerce</li>
                  <li>• Financial Services</li>
                  <li>• SaaS</li>
                  <li>• Global Markets</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-12">Experience</h2>
          <div className="space-y-8">
            <div className="border-l-4 border-slate-900 dark:border-white pl-6 py-2">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Venture Partner</h3>
                  <p className="text-slate-600 dark:text-slate-400">SparkLabs Taipei · Part-time</p>
                </div>
                <span className="text-slate-500 dark:text-slate-500 text-sm md:text-base">Mar 2017 - Present · 8 yrs 9 mos</span>
              </div>
              <p className="text-slate-600 dark:text-slate-400 mt-2">
                SparkLabs is a premier startup accelerator for entrepreneurs who seek to go global.
              </p>
            </div>
            
            <div className="border-l-4 border-slate-400 dark:border-slate-600 pl-6 py-2">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">President</h3>
                  <p className="text-slate-600 dark:text-slate-400">iQ License</p>
                </div>
                <span className="text-slate-500 dark:text-slate-500 text-sm md:text-base">Feb 2014 - Jan 2016 · 2 yrs</span>
              </div>
              <p className="text-slate-600 dark:text-slate-400 mt-2">
                Greater New York City Area
              </p>
              <p className="text-slate-600 dark:text-slate-400 mt-1">
                iQ License is the revolutionary network connecting today's best brands with leading retailers.
              </p>
            </div>

            <div className="border-l-4 border-slate-400 dark:border-slate-600 pl-6 py-2">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Board Member</h3>
                  <p className="text-slate-600 dark:text-slate-400">GoDaddy.com</p>
                </div>
                <span className="text-slate-500 dark:text-slate-500 text-sm md:text-base">2011 - Feb 2014 · 3 yrs 2 mos</span>
              </div>
            </div>

            <div className="border-l-4 border-slate-400 dark:border-slate-600 pl-6 py-2">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Board Member</h3>
                  <p className="text-slate-600 dark:text-slate-400">IPC Systems, Inc.</p>
                </div>
                <span className="text-slate-500 dark:text-slate-500 text-sm md:text-base">2006 - Feb 2014 · 8 yrs 2 mos</span>
              </div>
            </div>

            <div className="border-l-4 border-slate-400 dark:border-slate-600 pl-6 py-2">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Managing Director</h3>
                  <p className="text-slate-600 dark:text-slate-400">Silver Lake Partners</p>
                </div>
                <span className="text-slate-500 dark:text-slate-500 text-sm md:text-base">2005 - Feb 2014 · 9 yrs 2 mos</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 bg-white dark:bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-12">Featured Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((project) => (
              <div key={project} className="group relative bg-slate-50 dark:bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow">
                <div className="aspect-video bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800" />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Project Title {project}</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    A brief description of this project and the problem it solves.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-3 py-1 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-full text-sm">React</span>
                    <span className="px-3 py-1 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-full text-sm">Figma</span>
                  </div>
                  <a href="#" className="inline-flex items-center gap-2 text-slate-900 dark:text-white font-medium hover:gap-3 transition-all">
                    View Project <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">Let's Work Together</h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-8">
            I'm always interested in hearing about new projects and opportunities.
          </p>
          <a 
            href="mailto:contact@tonyling.com" 
            className="inline-block px-12 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-medium text-lg hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors"
          >
            Send me an email
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-600 dark:text-slate-400">© 2025 Tony Ling. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="https://www.linkedin.com/in/tony-ling-577b3a6/" target="_blank" rel="noopener noreferrer" className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
              LinkedIn
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
