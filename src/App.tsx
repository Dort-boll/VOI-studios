import { motion, useScroll, useTransform } from "motion/react";
import { 
  Play, 
  Film, 
  Camera, 
  Layers, 
  Mail, 
  Instagram, 
  Twitter, 
  Linkedin, 
  ChevronRight,
  ArrowRight,
  Menu,
  X
} from "lucide-react";
import { useState, useRef } from "react";
import { GlassCard, Section } from "./components/Layout";

const projects = [
  {
    title: "The Silent Echo",
    category: "Feature Film",
    year: "2024",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "Neon Pulse",
    category: "Music Video",
    year: "2023",
    image: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "Urban Solitude",
    category: "Documentary",
    year: "2024",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "Celestial Dreams",
    category: "Short Film",
    year: "2023",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1000",
  },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <div ref={containerRef} className="relative bg-black font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-black/10 backdrop-blur-md border-b border-white/5">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-serif font-bold tracking-tighter"
        >
          VOI<span className="text-white/50 italic">STUDIOS</span>
        </motion.div>

        <div className="hidden md:flex space-x-8 text-sm uppercase tracking-widest font-medium">
          {['Portfolio', 'About', 'Showcase', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-white/60 transition-colors">
              {item}
            </a>
          ))}
        </div>

        <button 
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center space-y-8 text-2xl font-serif"
        >
          {['Portfolio', 'About', 'Showcase', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              onClick={() => setIsMenuOpen(false)}
              className="hover:italic transition-all"
            >
              {item}
            </a>
          ))}
        </motion.div>
      )}

      {/* Hero Section */}
      <Section className="relative h-screen overflow-hidden">
        <motion.div 
          style={{ y: backgroundY }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-40 scale-110"
            alt="Cinematic Background"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black" />
        </motion.div>

        <div className="relative z-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[10px] uppercase tracking-[0.2em] mb-6">
              Est. 2018 • Visual Storytelling
            </span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold leading-[0.9] tracking-tighter mb-8">
              CRAFTING <br />
              <span className="italic text-white/40">CINEMATIC</span> <br />
              REALITIES.
            </h1>
            <p className="text-lg md:text-xl text-white/60 max-w-xl mb-10 font-light leading-relaxed">
              We are a premium filmmaking and visual arts house dedicated to the art of the moving image. Every frame is a story, every cut is a heartbeat.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-white text-black font-bold rounded-full flex items-center gap-2 hover:bg-white/90 transition-all group">
                View Showreel <Play size={18} fill="currentColor" />
              </button>
              <button className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full hover:bg-white/20 transition-all">
                Our Story
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-widest text-white/40">Scroll to explore</span>
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent"
          />
        </motion.div>
      </Section>

      {/* Portfolio Section */}
      <Section id="portfolio" className="bg-zinc-950">
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-serif mb-4">Selected Works</h2>
          <div className="h-px w-24 bg-white/20" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group relative aspect-[16/10] overflow-hidden rounded-2xl cursor-pointer"
            >
              <img 
                src={project.image} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                alt={project.title}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
              
              <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-white/60 mb-2 block">{project.category} • {project.year}</span>
                    <h3 className="text-2xl md:text-3xl font-serif font-bold">{project.title}</h3>
                  </div>
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                    <ArrowRight size={20} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors group">
            View Full Portfolio <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </Section>

      {/* About Section */}
      <Section id="about" className="bg-black">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative z-10 rounded-2xl overflow-hidden aspect-[4/5]"
            >
              <img 
                src="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&q=80&w=1000" 
                className="w-full h-full object-cover"
                alt="Studio"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="absolute -top-8 -left-8 w-full h-full border border-white/10 rounded-2xl -z-0" />
            
            <GlassCard className="absolute -bottom-10 -right-6 md:-right-10 z-20 max-w-xs hidden md:block">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Camera size={20} className="text-white/80" />
                </div>
                <span className="font-serif italic">The Vision</span>
              </div>
              <p className="text-sm text-white/60 leading-relaxed">
                "We don't just capture light; we capture the emotions that light creates."
              </p>
            </GlassCard>
          </div>

          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-white/40 mb-6 block">Our Ethos</span>
            <h2 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">
              Where <span className="italic">Art</span> Meets <br /> Technical <span className="text-white/40">Mastery.</span>
            </h2>
            <div className="space-y-6 text-white/60 text-lg font-light leading-relaxed">
              <p>
                VOI Studios was born from a singular obsession: the power of visual storytelling. We believe that every project, whether a feature film or a 15-second commercial, deserves a cinematic soul.
              </p>
              <p>
                Our team combines decades of experience in cinematography, direction, and post-production to deliver visuals that resonate on a primal level. We use cutting-edge technology not for its own sake, but as a tool to bring human stories to life.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 mt-12">
              <div>
                <div className="text-4xl font-serif mb-2">150+</div>
                <div className="text-xs uppercase tracking-widest text-white/40">Projects Delivered</div>
              </div>
              <div>
                <div className="text-4xl font-serif mb-2">12</div>
                <div className="text-xs uppercase tracking-widest text-white/40">Industry Awards</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Showcase Section */}
      <Section id="showcase" className="bg-zinc-950">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-6xl font-serif mb-6 italic">The Showcase</h2>
          <p className="text-white/60">A glimpse into our creative process and the diverse range of visual languages we speak.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GlassCard className="md:col-span-2 aspect-video flex flex-col justify-end relative overflow-hidden group">
            <img 
              src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1000" 
              className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:scale-105 transition-transform duration-1000"
              alt="Cinematography"
              referrerPolicy="no-referrer"
            />
            <div className="relative z-10">
              <Film className="mb-4 text-white/40" />
              <h3 className="text-2xl font-serif mb-2">Cinematography</h3>
              <p className="text-sm text-white/60">Mastering the interplay of light, shadow, and composition.</p>
            </div>
          </GlassCard>

          <GlassCard className="aspect-square flex flex-col justify-end relative overflow-hidden group">
            <img 
              src="https://images.unsplash.com/photo-1535016120720-40c646bebbfc?auto=format&fit=crop&q=80&w=1000" 
              className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:scale-105 transition-transform duration-1000"
              alt="Post Production"
              referrerPolicy="no-referrer"
            />
            <div className="relative z-10">
              <Layers className="mb-4 text-white/40" />
              <h3 className="text-2xl font-serif mb-2">Post-Production</h3>
              <p className="text-sm text-white/60">Where the story truly comes together in the edit.</p>
            </div>
          </GlassCard>
        </div>
      </Section>

      {/* Contact Section */}
      <Section id="contact" className="bg-black">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-5xl md:text-7xl font-serif mb-8 italic">Let's Create <br /> Something <span className="text-white/40">Iconic.</span></h2>
              <p className="text-white/60 mb-12 text-lg">Ready to bring your vision to life? We're always looking for new stories to tell and boundaries to push.</p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-white/40">Email Us</div>
                    <div className="text-lg">hello@voistudios.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    <Camera size={20} />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-white/40">Visit Studio</div>
                    <div className="text-lg">123 Cinematic Way, Los Angeles, CA</div>
                  </div>
                </div>
              </div>

              <div className="flex gap-6 mt-12">
                {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            <GlassCard className="p-8 md:p-12">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-white/40">Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-white/30 transition-colors" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-white/40">Email</label>
                    <input type="email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-white/30 transition-colors" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40">Project Type</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-white/30 transition-colors appearance-none">
                    <option className="bg-zinc-900">Feature Film</option>
                    <option className="bg-zinc-900">Commercial</option>
                    <option className="bg-zinc-900">Music Video</option>
                    <option className="bg-zinc-900">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40">Message</label>
                  <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-white/30 transition-colors" placeholder="Tell us about your vision..."></textarea>
                </div>
                <button className="w-full py-4 bg-white text-black font-bold rounded-lg hover:bg-white/90 transition-all">
                  Send Message
                </button>
              </form>
            </GlassCard>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center text-white/40 text-xs uppercase tracking-[0.2em]">
        <div className="mb-4 font-serif font-bold text-white tracking-tighter text-lg">VOI<span className="text-white/50 italic">STUDIOS</span></div>
        <p>© 2024 VOI Studios. All rights reserved. Crafted with passion.</p>
      </footer>
    </div>
  );
}
