"use client";

import { useState, useRef, useEffect } from "react";
import { personalData } from "@/data/personal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Copy, Mail, MapPin, Send, Check } from "lucide-react";
import { gsap, clipRevealSection } from "@/lib/gsap";

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".contact-item", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 30,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
      });
    }, sectionRef);
    
    return () => { ctx.revert(); };
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      // For now, simulate network request
      await new Promise(resolve => setTimeout(resolve, 1500));
      // TODO: Connect to backend (Formspree/Resend/etc)
      setSubmitStatus("success");
      if (formRef.current) formRef.current.reset();
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus("idle"), 3000);
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="py-24 md:py-32 relative bg-bg-surface overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 right-0 w-[800px] h-[500px] bg-white/[0.02] rounded-full blur-[150px] pointer-events-none translate-x-1/4 translate-y-1/4" />
      
      <div className="container-custom relative z-10">
        <SectionHeading
          eyebrow="Contact"
          title="Start a Project"
          subtitle="Interested in working together? Drop a message and I'll get back to you as soon as possible."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
          
          {/* Left: Contact Info */}
          <div className="flex flex-col gap-12">
            <div className="contact-item space-y-8">
              <h3 className="font-display font-bold text-3xl md:text-4xl text-white leading-tight">
                Let's build something <br/>
                <span className="text-white/40 italic">extraordinary.</span>
              </h3>
              <p className="font-body text-text-secondary text-lg leading-relaxed max-w-md">
                Whether you have a specific project in mind or just want to explore possibilities, I'm ready to collaborate.
              </p>
            </div>

            <div className="contact-item flex flex-col gap-6">
              {/* Email Button */}
              <button 
                onClick={handleCopyEmail}
                className="group flex items-center justify-between p-6 rounded-[var(--card-radius)] border border-white/[0.06] bg-bg-elevated hover:bg-white/[0.02] hover:border-white/[0.15] transition-all duration-300 text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/[0.05] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-body text-xs text-text-muted uppercase tracking-widest mb-1">Email</div>
                    <div className="font-mono text-sm md:text-base text-white">{personalData.email}</div>
                  </div>
                </div>
                <div className="text-text-muted group-hover:text-white transition-colors">
                  {copied ? <Check className="w-5 h-5 text-white" /> : <Copy className="w-5 h-5" />}
                </div>
              </button>

              {/* Location Box */}
              <div className="flex items-center gap-4 p-6 rounded-[var(--card-radius)] border border-white/[0.03] bg-transparent">
                <div className="w-12 h-12 rounded-full border border-white/[0.06] flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-white/50" />
                </div>
                <div>
                  <div className="font-body text-xs text-text-muted uppercase tracking-widest mb-1">Location</div>
                  <div className="font-body text-sm md:text-base text-white">{personalData.location}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form with floating lines */}
          <div className="contact-item">
            <form 
              ref={formRef}
              onSubmit={handleSubmit} 
              className="flex flex-col gap-8 p-8 md:p-12 rounded-[var(--card-radius-lg)] border border-white/[0.06] bg-bg-elevated backdrop-blur-xl relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-noise opacity-[0.03]" />
              
              <div className="relative z-10 flex flex-col gap-8">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="font-mono text-xs text-text-muted uppercase tracking-widest">Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="floating-input"
                    placeholder="John Doe"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="font-mono text-xs text-text-muted uppercase tracking-widest">Email</label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="floating-input"
                    placeholder="john@example.com"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="font-mono text-xs text-text-muted uppercase tracking-widest">Message</label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    className="floating-input resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  disabled={isSubmitting}
                  className="w-full group mt-4 relative overflow-hidden"
                >
                  <span className={`flex items-center justify-center gap-2 transition-transform duration-300 ${isSubmitting ? '-translate-y-12' : 'translate-y-0'}`}>
                    {submitStatus === "success" ? "Message Sent" : "Send Message"}
                    {submitStatus !== "success" && <Send className="w-4 h-4 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                  </span>
                  
                  {/* Loading spinner */}
                  <div className={`absolute inset-0 flex items-center justify-center transition-transform duration-300 ${isSubmitting ? 'translate-y-0' : 'translate-y-12'}`}>
                    <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                  </div>
                </Button>
                
                {submitStatus === "success" && (
                  <p className="font-body text-sm text-center text-white/70 animate-fade-in">
                    Thanks for reaching out! I'll get back to you soon.
                  </p>
                )}
                {submitStatus === "error" && (
                  <p className="font-body text-sm text-center text-red-400 animate-fade-in">
                    Something went wrong. Please try again or email me directly.
                  </p>
                )}
              </div>
            </form>
          </div>
          
        </div>
      </div>
    </section>
  );
}
