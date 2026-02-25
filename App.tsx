
import React, { useEffect, useRef, useState } from 'react';
import ParticleImage from './components/ParticleImage';
import WavesBg from './components/WavesBg';
import StarfieldBg from './components/StarfieldBg';
import FlowBg from './components/FlowBg';

const honors = [
  {
    title: "5x NBA Champion",
    desc: "Won titles in 2000, 2001, 2002, 2009, and 2010 with the Lakers.",
    image: "/honors/h_champ.jpg"
  },
  {
    title: "NBA MVP (2008)",
    desc: "Recognized as the league's most dominant individual force.",
    image: "/honors/h_mvp.jpg"
  },
  {
    title: "2x Finals MVP",
    desc: "Led his team to glory in the 2009 and 2010 NBA Finals.",
    image: "/honors/h_finals_mvp.jpg"
  },
  {
    title: "18x NBA All-Star",
    desc: "A perennial selection among the basketball elite.",
    image: "/honors/h_allstar.jpg"
  },
  {
    title: "2x Olympic Gold Medalist",
    desc: "Represented Team USA with distinction in 2008 and 2012.",
    image: "/honors/h_olympic.jpg"
  },
  {
    title: "Oscar Winner",
    desc: "Awarded Best Animated Short for his poetic 'Dear Basketball'.",
    image: "/honors/h_oscar.jpg"
  },
  {
    title: "Retired No. 8 & 24",
    desc: "The only player to have two jerseys hanging in the same rafters.",
    image: "/honors/h_retired.jpg"
  },
  {
    title: "4th All-Time Scoring",
    desc: "Amassed 33,643 points through relentless dedication.",
    image: "/honors/h_scoring.jpg"
  },
  {
    title: "Hall of Fame 2020",
    desc: "Inducted into the Naismith Memorial Basketball Hall of Fame.",
    image: "/honors/h_halloffame.jpg"
  }
];

const onCourtSkills = ["Footwork", "Fadeaway", "Defense", "Clutch Shooting", "Stamina", "Ball Handling", "Post Mastery", "Perimeter Locking", "Versatility", "Fast Break", "Basketball IQ", "Agility"];
const mambaMentality = ["Resilience", "Hyper-Focus", "Curiosity", "Leadership", "Passion", "Storytelling", "Mental Toughness", "Work Ethic", "Execution", "Obsession", "Motivation", "Vision"];

const mambaPillars = [
  { label: "01 RESILIENCE", text: "The ability to withstand and recover quickly from difficulties." },
  { label: "02 FEARLESSNESS", text: "Accepting that failure exists but not being afraid of it." },
  { label: "03 OBSESSIVENESS", text: "The desire to be the best at what you do, no matter the cost." },
  { label: "04 RELENTLESSNESS", text: "Continuing without becoming weaker, less severe, or yielding." },
  { label: "05 ADAPTABILITY", text: "The capacity to adjust to new conditions and find a way to win." }
];

// Reveal Wrapper Component for Loading Drop Animation
const Reveal: React.FC<{ children: React.ReactNode; delay?: number; className?: string; active?: boolean }> = ({ children, delay = 0, className = "", active }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (active !== undefined) {
      if (active) setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [active]);

  return (
    <div
      ref={ref}
      className={`reveal ${isVisible ? 'active' : ''} ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const App: React.FC = () => {
  const section2Ref = useRef<HTMLElement>(null);
  const [isSection2Active, setIsSection2Active] = useState(false);
  const [isHeroActive, setIsHeroActive] = useState(false);

  useEffect(() => {
    // Explicitly activate hero content on mount to fix loading issue
    setIsHeroActive(true);

    const handleScroll = () => {
      if (!section2Ref.current || isSection2Active) return;
      const rect = section2Ref.current.getBoundingClientRect();
      // Trigger when the section top reaches the top of the viewport
      if (rect.top <= 0) {
        setIsSection2Active(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check initial state
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isSection2Active]);

  return (
    <div className="bg-black text-white selection:bg-white selection:text-black">
      {/* Section 1: Hero & Tribute Portrait */}
      <section className="relative min-h-screen w-full flex flex-col md:flex-row items-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0 opacity-100">
          <ParticleImage />
        </div>

        <div className="relative z-10 w-full md:w-[45%] h-[45vh] md:h-screen pointer-events-none" />

        <div className="relative z-20 w-full md:w-[55%] p-8 md:p-20 flex flex-col justify-center bg-gradient-to-t from-black via-black/40 to-transparent md:bg-none">
          <div className="max-w-2xl">
            <Reveal active={isHeroActive} delay={200}>
              <h1 className="text-5xl md:text-9xl font-black tracking-tighter leading-none mb-4 md:mb-6">
                KOBE <br className="hidden md:block" /> BRYANT
              </h1>
            </Reveal>
            <Reveal active={isHeroActive} delay={400}>
              <p className="text-zinc-400 text-sm md:text-2xl uppercase tracking-[0.3em] font-light mb-6 md:mb-8">
                Legend • Mamba • Icon
              </p>
            </Reveal>
            <Reveal active={isHeroActive} delay={600}>
              <div className="h-px w-16 md:w-24 bg-white mb-6 md:mb-8" />
            </Reveal>
            <Reveal active={isHeroActive} delay={800}>
              <p className="text-zinc-500 max-w-md text-xs md:text-base leading-relaxed uppercase tracking-wider">
                Celebrating the Life and Legacy of the Black Mamba. 20 Seasons of Excellence with the Los Angeles Lakers.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 2: Legacy & Philosophy - Specialized Animation Trigger */}
      <section
        ref={section2Ref}
        className="relative min-h-screen w-full flex items-center justify-center overflow-hidden border-b border-white/5"
      >
        <div className="absolute inset-0 z-0">
          <WavesBg />
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-12 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
            <div className="lg:col-span-6 space-y-12">
              <div className="space-y-4">
                <Reveal active={isSection2Active} delay={0}>
                  <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.5em] text-white/40">The Journey</span>
                </Reveal>
                <Reveal active={isSection2Active} delay={150}>
                  <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-white leading-[0.9]">
                    ELITE <br /> LINEAGE
                  </h2>
                </Reveal>
              </div>
              <div className="max-w-xl space-y-10">
                <Reveal active={isSection2Active} delay={300}>
                  <p className="text-xl md:text-2xl font-light leading-relaxed text-zinc-300 border-l-2 border-white/20 pl-8">
                    Kobe Bean Bryant didn't just play basketball; he transformed the pursuit of perfection into a <span className="text-white font-medium italic">Universal Philosophy</span>.
                  </p>
                </Reveal>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-4">
                  <Reveal active={isSection2Active} delay={450} className="space-y-1">
                    <span className="text-[10px] uppercase tracking-widest text-zinc-500 block">All-Star</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl md:text-5xl font-black text-white">18</span>
                      <span className="text-xs text-white/40">X</span>
                    </div>
                  </Reveal>
                  <Reveal active={isSection2Active} delay={550} className="space-y-1">
                    <span className="text-[10px] uppercase tracking-widest text-zinc-500 block">Defensive 1st</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl md:text-5xl font-black text-white">9</span>
                      <span className="text-xs text-white/40">X</span>
                    </div>
                  </Reveal>
                  <Reveal active={isSection2Active} delay={650} className="space-y-1">
                    <span className="text-[10px] uppercase tracking-widest text-zinc-500 block">Scoring Titles</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl md:text-5xl font-black text-white">2</span>
                      <span className="text-xs text-white/40">X</span>
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 w-full">
              <Reveal active={isSection2Active} delay={800} className="relative group">
                <div className="absolute -inset-2 bg-white/10 blur-2xl opacity-10 group-hover:opacity-20 transition duration-1000"></div>
                <div className="relative bg-black/60 backdrop-blur-3xl border border-white/10 p-8 md:p-12 space-y-10 shadow-3xl overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-5">
                    <span className="text-8xl font-black italic">24</span>
                  </div>

                  <div className="flex justify-between items-start border-b border-white/10 pb-6 relative z-10">
                    <h3 className="text-xs font-black uppercase tracking-[0.4em] text-white">Mamba Wisdom</h3>
                    <div className="flex gap-1">
                      {[1, 2, 3].map(i => <div key={i} className="w-1.5 h-1.5 rounded-full bg-white/20"></div>)}
                    </div>
                  </div>

                  <div className="space-y-8 relative z-10">
                    {mambaPillars.map((pillar, idx) => (
                      <Reveal key={idx} active={isSection2Active} delay={1000 + (idx * 100)}>
                        <div className="group/pillar flex gap-6 items-start transition-all duration-500 hover:translate-x-2">
                          <div className="flex flex-col items-center">
                            <div className="w-2 h-2 rounded-full bg-white/30 group-hover/pillar:bg-white transition-colors"></div>
                            {idx !== mambaPillars.length - 1 && <div className="w-[1px] h-10 bg-white/10 mt-1"></div>}
                          </div>
                          <div className="space-y-1">
                            <h4 className="text-[10px] font-black tracking-[0.2em] text-white/50 group-hover/pillar:text-white transition-colors">
                              {pillar.label}
                            </h4>
                            <p className="text-xs md:text-sm text-zinc-400 font-light leading-relaxed group-hover/pillar:text-zinc-200">
                              {pillar.text}
                            </p>
                          </div>
                        </div>
                      </Reveal>
                    ))}
                  </div>

                  <div className="pt-8 flex items-center justify-between opacity-50 relative z-10">
                    <div className="text-[9px] uppercase tracking-widest font-bold">Eternal Perspective</div>
                    <div className="h-[1px] flex-1 mx-4 bg-white/10"></div>
                    <div className="text-[9px] font-mono">08 . 24</div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Honors & Recognition */}
      <section className="relative min-h-screen w-full flex flex-col justify-center overflow-hidden border-b border-white/5 py-24">
        <div className="absolute inset-0 z-0">
          <StarfieldBg />
        </div>

        <div className="relative z-10 container mx-auto px-6 mb-16 text-center">
          <Reveal>
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.8em] text-white/30 block mb-4">Milestones of Greatness</span>
          </Reveal>
          <Reveal delay={200}>
            <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-white">HONORS</h2>
          </Reveal>
        </div>

        <Reveal delay={400} className="relative z-10 marquee-container space-y-8 md:space-y-12">
          <div className="flex overflow-hidden mask-fade-edges">
            <div className="animate-marquee-left flex gap-4 md:gap-8 px-4 md:px-8">
              {[...honors, ...honors].map((item, i) => (
                <div key={i} className="relative w-[300px] md:w-[450px] h-[400px] overflow-hidden group/card border border-white/10">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover/card:scale-110 opacity-60 grayscale group-hover/card:grayscale-0 group-hover/card:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                  <div className="absolute inset-0 p-8 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-mono text-white/40 tracking-widest">H-{String((i % honors.length) + 1).padStart(2, '0')}</span>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg md:text-2xl font-black text-white leading-tight uppercase tracking-tighter">{item.title}</h3>
                      <p className="text-[9px] md:text-[11px] text-zinc-300 uppercase tracking-widest leading-relaxed opacity-0 group-hover/card:opacity-100 transition-opacity duration-500">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex overflow-hidden mask-fade-edges">
            <div className="animate-marquee-right flex gap-4 md:gap-8 px-4 md:px-8">
              {[...honors, ...honors].reverse().map((item, i) => (
                <div key={i} className="relative w-[300px] md:w-[450px] h-[400px] overflow-hidden group/card border border-white/10">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover/card:scale-110 opacity-60 grayscale group-hover/card:grayscale-0 group-hover/card:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                  <div className="absolute inset-0 p-8 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-mono text-white/40 tracking-widest">L-{String((i % honors.length) + 1).padStart(2, '0')}</span>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg md:text-2xl font-black text-white leading-tight uppercase tracking-tighter">{item.title}</h3>
                      <p className="text-[9px] md:text-[11px] text-zinc-300 uppercase tracking-widest leading-relaxed opacity-0 group-hover/card:opacity-100 transition-opacity duration-500">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="absolute inset-y-0 left-0 w-24 md:w-48 bg-gradient-to-r from-black to-transparent z-20 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-24 md:w-48 bg-gradient-to-l from-black to-transparent z-20 pointer-events-none"></div>
      </section>

      {/* Section 4: The Mamba Mentality */}
      <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden py-32 bg-zinc-950">
        <div className="absolute inset-0 z-0">
          <FlowBg />
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-12">
          <div className="mb-24 relative">
            <span className="absolute -top-12 left-0 text-[100px] md:text-[200px] font-black text-white/[0.03] select-none pointer-events-none tracking-tighter">ESSENCE</span>
            <div className="relative z-10">
              <Reveal>
                <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-white mb-4">THE MAMBA <br />MENTALITY</h2>
              </Reveal>
              <Reveal delay={200}>
                <div className="h-1 w-24 bg-white mb-6"></div>
              </Reveal>
              <Reveal delay={400}>
                <p className="text-zinc-500 uppercase tracking-[0.4em] text-[10px] md:text-xs font-bold">The Blueprint of Athletic and Personal Greatness</p>
              </Reveal>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 lg:gap-20">

            {/* Category 1: On-Court Performance */}
            <div className="group space-y-10">
              <Reveal className="flex items-center gap-6">
                <span className="text-3xl md:text-5xl font-black text-white/10 group-hover:text-white/40 transition-colors duration-700">01</span>
                <div className="flex-1 h-px bg-white/10"></div>
                <h3 className="text-xl md:text-3xl font-bold tracking-tight text-white uppercase italic">Technical Skillset</h3>
              </Reveal>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
                {onCourtSkills.map((skill, idx) => (
                  <Reveal key={idx} delay={200 + (idx * 50)} className="relative group/skill overflow-hidden">
                    <div className="absolute inset-0 bg-white/[0.02] backdrop-blur-3xl border border-white/10 group-hover/skill:border-white/40 transition-all duration-500"></div>
                    <div className="relative p-4 md:p-6 text-center z-10">
                      <span className="text-[9px] md:text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500 group-hover/skill:text-white transition-all duration-300">
                        {skill}
                      </span>
                    </div>
                    <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent scale-x-0 group-hover/skill:scale-x-100 transition-transform duration-700"></div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Category 2: Mindset Architecture */}
            <div className="group space-y-10">
              <Reveal className="flex items-center gap-6">
                <span className="text-3xl md:text-5xl font-black text-white/10 group-hover:text-white/40 transition-colors duration-700">02</span>
                <div className="flex-1 h-px bg-white/10"></div>
                <h3 className="text-xl md:text-3xl font-bold tracking-tight text-white uppercase italic">The Mentality</h3>
              </Reveal>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
                {mambaMentality.map((mindset, idx) => (
                  <Reveal key={idx} delay={200 + (idx * 50)} className="relative group/skill overflow-hidden">
                    <div className="absolute inset-0 bg-white/[0.02] backdrop-blur-3xl border border-white/10 group-hover/skill:border-white/40 transition-all duration-500"></div>
                    <div className="relative p-4 md:p-6 text-center z-10">
                      <span className="text-[9px] md:text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500 group-hover/skill:text-white transition-all duration-300">
                        {mindset}
                      </span>
                    </div>
                    <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent scale-x-0 group-hover/skill:scale-x-100 transition-transform duration-700"></div>
                  </Reveal>
                ))}
              </div>
            </div>

          </div>

          <Reveal delay={800} className="mt-32 pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="space-y-2 text-center md:text-left">
              <h4 className="text-white font-bold tracking-widest uppercase text-sm">Philosophical Impact</h4>
              <p className="text-zinc-500 text-[10px] md:text-xs uppercase tracking-wider max-w-sm">"The most important thing is to try and inspire people so that they can be great in whatever they want to do."</p>
            </div>
            <div className="flex gap-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-1 h-1 bg-white/40 rounded-full animate-pulse" style={{ animationDelay: `${i * 200}ms` }}></div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="bg-black py-16 border-t border-white/5 text-center">
        <Reveal className="container mx-auto px-6">
          <div className="mb-8">
            <span className="text-white font-black tracking-[1em] uppercase text-xs md:text-sm">KOBE BRYANT</span>
          </div>
          <p className="text-[8px] md:text-[10px] tracking-[0.5em] text-zinc-600 uppercase">
            Eternal Legacy • 1978 - 2020 • Rest in Power
          </p>
          <div className="mt-12 text-[8px] text-zinc-800 uppercase tracking-widest">
            © {new Date().getFullYear()} Mamba & Mambacita Sports Foundation. Tribute Page Implementation.
          </div>
        </Reveal>
      </footer>
    </div>
  );
};

export default App;
