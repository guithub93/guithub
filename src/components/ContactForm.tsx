import React, { useState } from 'react';
import { Mail, Send, CheckCircle, MessageSquare, Briefcase, MapPin, Linkedin, Phone } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: 'Case Study / Opportunity',
    message: '',
  });

  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMessage('Please fill in all required fields (Name, Email, and Message).');
      return;
    }

    setErrorMessage('');
    setIsSending(true);

    // Simulate sending message
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
      setFormData({
        name: '',
        email: '',
        company: '',
        subject: 'Case Study / Opportunity',
        message: '',
      });
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-[#0a0a0a] text-white border-t border-white/10 relative overflow-hidden">
      {/* Background glow spot */}
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-blue-500/[0.03] rounded-full blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-sm border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-mono text-blue-400">
              <Mail className="h-3.5 w-3.5" />
              Direct Contact
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-light tracking-tight text-white leading-tight">
              Let's Talk About <span className="font-serif italic text-blue-400">Your Next Product?</span>
            </h2>
            <p className="text-white/60 text-sm md:text-base leading-relaxed">
              I'm always open to discussing new opportunities, challenging projects, design systems architecture, or how to optimize your business's conversion rates.
            </p>

            <div className="pt-8 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-white/5 border border-white/10 rounded-sm text-blue-400">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 block">Business Email</span>
                  <a href="mailto:guischmitt93@gmail.com" className="text-sm font-semibold text-white hover:text-blue-400 transition-colors">
                    guischmitt93@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-white/5 border border-white/10 rounded-sm text-blue-400">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 block">Location</span>
                  <span className="text-sm font-semibold text-white">
                    Florianópolis, Brazil
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-white/5 border border-white/10 rounded-sm text-blue-400">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 block">Phone</span>
                  <a href="tel:+5548985031227" className="text-sm font-semibold text-white hover:text-blue-400 transition-colors">
                    +55 48 985031227
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-white/5 border border-white/10 rounded-sm text-blue-400">
                  <Linkedin className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 block">LinkedIn</span>
                  <a href="https://linkedin.com/in/guilherme-schmitt-83969992/?skipRedirect=true" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-white hover:text-blue-400 transition-colors">
                    linkedin.com/in/guilherme-schmitt-83969992
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-white/5 border border-white/10 rounded-sm text-blue-400">
                  <Briefcase className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 block">Availability</span>
                  <span className="text-sm font-semibold text-zinc-300">
                    Available for remote projects worldwide.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7 bg-white/5 border border-white/10 p-8 md:p-10 rounded-2xl relative overflow-hidden">
            {isSent ? (
              <div className="text-center py-12 space-y-4">
                <div className="inline-flex p-3 bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20">
                  <CheckCircle className="h-8 w-8" />
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  Message Sent Successfully!
                </h3>
                <p className="text-white/60 text-sm max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out! I will review your message carefully and get back to you at the email provided as soon as possible (typically within 24 hours).
                </p>
                <button
                  onClick={() => setIsSent(false)}
                  className="mt-6 px-4 py-2 border border-blue-500/30 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 text-xs font-bold uppercase tracking-wider rounded-sm transition-all cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-bold block">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g., John Doe"
                      className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-blue-500/50 transition-colors"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-bold block">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g., client@company.com"
                      className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-blue-500/50 transition-colors"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Company */}
                  <div className="space-y-1.5">
                    <label htmlFor="company" className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-bold block">
                      Company (Optional)
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="e.g., My Startup"
                      className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-blue-500/50 transition-colors"
                    />
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label htmlFor="subject" className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-bold block">
                      Subject
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors"
                    >
                      <option className="bg-[#0a0a0a]" value="Case Study / Opportunity">Case Study / Opportunity</option>
                      <option className="bg-[#0a0a0a]" value="Consulting Project">Consulting Project</option>
                      <option className="bg-[#0a0a0a]" value="Feedback / Networking">Feedback / Networking</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-bold block">
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Describe your project, challenge, or idea with some details..."
                    className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-blue-500/50 transition-colors resize-none"
                    required
                  />
                </div>

                {errorMessage && (
                  <p className="text-red-400 text-xs font-semibold">
                    {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-400 text-[#0a0a0a] font-bold py-3 px-6 rounded-sm text-xs uppercase tracking-wider transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {isSending ? (
                    <>
                      <span className="animate-spin rounded-full h-4 w-4 border-2 border-[#0a0a0a] border-t-transparent" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
