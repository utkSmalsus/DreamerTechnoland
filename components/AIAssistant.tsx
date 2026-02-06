
import React, { useState } from 'react';
import { getAITechRecommendation } from '../services/geminiService';

const AIAssistant: React.FC = () => {
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ techStack: string[], roles: string[], summary: string } | null>(null);

  const handleMatch = async () => {
    if (!description.trim()) return;
    setLoading(true);
    const recommendation = await getAITechRecommendation(description);
    setResult(recommendation);
    setLoading(false);
  };

  return (
    <section id="ai-assistant" className="py-24 bg-slate-900/30">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">AI-Powered <span className="text-gradient">Talent Matcher</span></h2>
          <p className="text-slate-400">Describe your project and let our AI suggest the perfect tech stack and talent roles for your team.</p>
        </div>

        <div className="glass-card p-8 rounded-3xl glow-effect">
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-300 mb-2">Project Vision & Goals</label>
            <textarea
              className="w-full bg-slate-800/50 border border-slate-700 rounded-xl p-4 text-slate-100 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              rows={4}
              placeholder="e.g., We are building a high-traffic e-commerce platform with real-time inventory tracking and AI-driven recommendations..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <button
            onClick={handleMatch}
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 py-4 rounded-xl font-bold text-lg transition-all disabled:opacity-50 flex items-center justify-center space-x-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Analyzing Project...</span>
              </>
            ) : (
              <span>Generate Requirements</span>
            )}
          </button>

          {result && (
            <div className="mt-10 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-purple-400 font-bold mb-3 uppercase tracking-wider text-xs">Recommended Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {result.techStack.map((tech, idx) => (
                      <span key={idx} className="bg-slate-800 border border-slate-700 px-3 py-1 rounded-full text-sm text-slate-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-blue-400 font-bold mb-3 uppercase tracking-wider text-xs">Required Expertise</h4>
                  <ul className="space-y-2">
                    {result.roles.map((role, idx) => (
                      <li key={idx} className="flex items-center space-x-2 text-sm text-slate-300">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                        <span>{role}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                <p className="text-sm italic text-slate-300 leading-relaxed">
                  "{result.summary}"
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AIAssistant;
