
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import AIAssistant from './components/AIAssistant';
import ServiceDocument from './components/ServiceDocument';
import { BENEFITS, TECH_STACK, FAQS } from './constants';

const App: React.FC = () => {
  const [isDocOpen, setIsDocOpen] = useState(false);

  return (
    <div className={`min-h-screen ${isDocOpen ? 'overflow-hidden' : ''}`}>
      <Navbar />
      
      {/* Service Capability Document Overlay */}
      <ServiceDocument isOpen={isDocOpen} onClose={() => setIsDocOpen(false)} />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-30">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/30 blur-[120px] rounded-full animate-pulse"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/30 blur-[120px] rounded-full animate-pulse delay-700"></div>
        </div>

        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="inline-block px-4 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-blue-400 text-sm font-semibold mb-6 animate-bounce">
            #1 Rated IT Staff Augmentation Partner
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-8 leading-tight">
            Scale Your Team with <br />
            <span className="text-gradient">Elite Tech Talent</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Bridge your talent gap with pre-vetted senior developers. 
            Onboard expert IT staff in 48 hours to accelerate your product development.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <a href="#contact" className="w-full sm:w-auto bg-gradient-primary px-10 py-4 rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-blue-500/20 transition-all">
              Hire Developers Now
            </a>
            <button 
              onClick={() => setIsDocOpen(true)}
              className="w-full sm:w-auto border border-slate-700 bg-slate-900/50 backdrop-blur px-10 py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-all flex items-center justify-center space-x-2"
            >
              <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
              <span>View Capabilities</span>
            </button>
          </div>

          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-60">
            <div className="flex flex-col items-center">
              <span className="text-3xl font-bold text-white">500+</span>
              <span className="text-sm uppercase tracking-widest">Developers</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-bold text-white">48h</span>
              <span className="text-sm uppercase tracking-widest">Hiring Cycle</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-bold text-white">150+</span>
              <span className="text-sm uppercase tracking-widest">Projects Done</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-bold text-white">98%</span>
              <span className="text-sm uppercase tracking-widest">Retention</span>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-24 bg-slate-950">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Why Choose <span className="text-blue-500">Dreamer Technoland</span>?</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">We provide elite developers who don't just write code, but build scalable business solutions.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BENEFITS.map((benefit) => (
              <div key={benefit.id} className="glass-card p-8 rounded-2xl hover:border-blue-500/50 transition-all group">
                <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-500 font-bold text-xl mb-6 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                  0{benefit.id}
                </div>
                <h3 className="text-xl font-bold mb-4">{benefit.title}</h3>
                <p className="text-slate-400 leading-relaxed text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section id="tech" className="py-24 bg-slate-900/20 border-y border-slate-900">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-16">Expertise in <span className="text-gradient">Leading Technologies</span></h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {TECH_STACK.map((tech, idx) => (
              <div key={idx} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:scale-105 transition-transform cursor-default">
                <div className="font-bold text-lg mb-1">{tech.name}</div>
                <div className="text-xs text-blue-400 uppercase tracking-widest">{tech.category}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Assistant Hook */}
      <AIAssistant />

      {/* Engagement Models */}
      <section id="process" className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">Our Simple <span className="text-blue-500">4-Step Process</span> to Scale</h2>
              <div className="space-y-8">
                {[
                  { step: '01', title: 'Consultation', text: 'We analyze your current team structure and project requirements.' },
                  { step: '02', title: 'Selection', text: 'Receive hand-picked profiles of pre-vetted developers within 24 hours.' },
                  { step: '03', title: 'Onboarding', text: 'Developers integrate into your workflows, tools, and culture seamlessly.' },
                  { step: '04', title: 'Growth', text: 'Continuous support and performance monitoring to ensure project success.' }
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-6">
                    <div className="text-4xl font-black text-slate-800 select-none">{item.step}</div>
                    <div>
                      <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                      <p className="text-slate-400">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl blur-2xl opacity-20"></div>
                <img src="https://picsum.photos/800/600" alt="Team Collaboration" className="relative rounded-3xl object-cover w-full aspect-video shadow-2xl border border-slate-800" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-slate-950">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Frequently Asked <span className="text-gradient">Questions</span></h2>
          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <details key={idx} className="group glass-card rounded-2xl p-6 cursor-pointer">
                <summary className="flex justify-between items-center list-none font-bold text-lg">
                  {faq.question}
                  <span className="text-blue-500 transition-transform group-open:rotate-180">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </span>
                </summary>
                <p className="mt-4 text-slate-400 leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="bg-slate-900 pt-24 pb-12 border-t border-slate-800">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 lg:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-white text-xl">D</div>
                <span className="text-2xl font-extrabold tracking-tight">Dreamer<span className="text-blue-500">Technoland</span></span>
              </div>
              <p className="text-slate-400 max-w-sm mb-8 leading-relaxed">
                Empowering innovative companies with world-class engineering talent. 
                Your vision, our builders. Let's create something extraordinary together.
              </p>
              <div className="flex space-x-4">
                {['LinkedIn', 'Twitter', 'Github'].map(platform => (
                  <a key={platform} href="#" className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-blue-500/20 transition-colors text-sm font-medium">
                    {platform[0]}
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6 text-white">Services</h4>
              <ul className="space-y-4 text-slate-400">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Staff Augmentation</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Dedicated Teams</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Custom Software</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Cloud Consulting</a></li>
                <li>
                  <button onClick={() => setIsDocOpen(true)} className="text-blue-400 hover:text-blue-300 transition-colors text-sm font-bold flex items-center space-x-2 mt-4">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                    <span>Download Capability Guide</span>
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 text-white">Ready to hire?</h4>
              <p className="text-slate-400 mb-6 text-sm">Schedule a call with our talent advisors to find your next lead developer.</p>
              <button className="w-full bg-blue-600 hover:bg-blue-500 py-3 rounded-xl font-bold transition-all glow-effect">
                Book a Meeting
              </button>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 text-center text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} Dreamer Technoland IT Solutions. All Rights Reserved. 
            <div className="mt-2 space-x-4">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
