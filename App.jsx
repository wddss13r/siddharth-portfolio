import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";

// ============================================================
// REACTBITS PLACEHOLDERS — swap these with real components
// ============================================================
// PLACEHOLDER: import TextPressure from './TextPressure';
// PLACEHOLDER: import TiltedScroll from './TiltedScroll';
// PLACEHOLDER: import ShinyText from './ShinyText';
// ============================================================

// ── Shiny Text Placeholder ──────────────────────────────────
const ShinyText = ({ text, className = "" }) => (
  <span className={`shiny-text ${className}`}>{text}</span>
);

// ── Terminal Typing Effect ──────────────────────────────────
const TerminalTyper = ({ lines, onComplete }) => {
  const [displayed, setDisplayed] = useState([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (currentLine >= lines.length) {
      setDone(true);
      onComplete?.();
      return;
    }
    const line = lines[currentLine];
    if (currentChar < line.length) {
      const t = setTimeout(() => {
        setDisplayed(prev => {
          const copy = [...prev];
          copy[currentLine] = (copy[currentLine] || "") + line[currentChar];
          return copy;
        });
        setCurrentChar(c => c + 1);
      }, 38);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setCurrentLine(l => l + 1);
        setCurrentChar(0);
      }, 300);
      return () => clearTimeout(t);
    }
  }, [currentLine, currentChar, lines]);

  return (
    <div className="font-mono text-sm md:text-base">
      {lines.map((_, i) => (
        <div key={i} className="flex items-center gap-2 leading-7">
          {i < currentLine || (i === currentLine && currentChar > 0) ? (
            <>
              <span className="text-cyber-green">❯</span>
              <span className="text-neutral-300">{displayed[i] || ""}</span>
              {i === currentLine && !done && (
                <span className="inline-block w-2 h-4 bg-cyber-cyan animate-pulse" />
              )}
            </>
          ) : null}
        </div>
      ))}
      {done && <span className="inline-block w-2 h-4 bg-cyber-cyan animate-pulse ml-1" />}
    </div>
  );
};

// ── Glow Button ─────────────────────────────────────────────
const GlowButton = ({ children, href, onClick, variant = "cyan", className = "" }) => {
  const colors = {
    cyan: "border-cyber-cyan/50 text-cyber-cyan hover:bg-cyber-cyan/10 hover:border-cyber-cyan hover:shadow-[0_0_30px_rgba(0,209,255,0.4)]",
    green: "border-cyber-green/50 text-cyber-green hover:bg-cyber-green/10 hover:border-cyber-green hover:shadow-[0_0_30px_rgba(57,255,20,0.4)]",
  };
  const cls = `inline-flex items-center gap-2 px-6 py-3 border rounded-lg font-mono text-sm transition-all duration-300 cursor-pointer ${colors[variant]} ${className}`;
  if (href) return <a href={href} className={cls} target="_blank" rel="noopener noreferrer">{children}</a>;
  return <button onClick={onClick} className={cls}>{children}</button>;
};

// ── Spotlight Card ──────────────────────────────────────────
// PLACEHOLDER: Replace inner with SpotlightCard from ReactBits
const GlassCard = ({ children, className = "", glowColor = "rgba(0,209,255,0.15)" }) => {
  const ref = useRef(null);
  const handleMove = e => {
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ref.current.style.setProperty("--mx", `${x}px`);
    ref.current.style.setProperty("--my", `${y}px`);
    ref.current.style.setProperty("--gc", glowColor);
  };
  return (
    <div ref={ref} onMouseMove={handleMove} className={`spotlight-card ${className}`}>
      {children}
    </div>
  );
};

// ── Section Wrapper with Fade-in ────────────────────────────
const Section = ({ id, children, className = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.section
      id={id}
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`relative px-4 md:px-8 lg:px-16 xl:px-24 ${className}`}
    >
      {children}
    </motion.section>
  );
};

// ── Section Label ────────────────────────────────────────────
const SectionLabel = ({ children }) => (
  <div className="flex items-center gap-3 mb-4">
    <span className="h-px w-8 bg-cyber-cyan/60" />
    <ShinyText text={children} className="text-xs font-mono tracking-[0.3em] uppercase text-cyber-cyan" />
    <span className="h-px flex-1 bg-cyber-cyan/10" />
  </div>
);

// ── Background Grid ──────────────────────────────────────────
const CyberGrid = () => (
  <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
    <div className="absolute inset-0 cyber-grid opacity-[0.04]" />
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-cyber-cyan/5 blur-[120px] rounded-full" />
    <div className="absolute bottom-1/3 right-0 w-[400px] h-[400px] bg-purple-500/5 blur-[100px] rounded-full" />
  </div>
);

// ── Nav ──────────────────────────────────────────────────────
const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Origin", "Projects", "Sahayak", "Skills", "Contact"];

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-3 bg-black/80 backdrop-blur-xl border-b border-white/5" : "py-5"}`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <span className="font-mono text-cyber-cyan text-sm tracking-widest">SD://</span>
        <div className="hidden md:flex items-center gap-8">
          {links.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`}
              className="font-mono text-xs text-neutral-400 hover:text-cyber-cyan transition-colors duration-200 tracking-widest uppercase">
              {link}
            </a>
          ))}
        </div>
        <GlowButton href="mailto:siddharth@architect.dev" variant="cyan" className="text-xs py-2 px-4">
          CONNECT
        </GlowButton>
      </div>
    </motion.nav>
  );
};

// ── Hero ─────────────────────────────────────────────────────
const Hero = () => {
  const [termDone, setTermDone] = useState(false);
  const termLines = [
    "root@siddharth:~$ init_portfolio.sh --force",
    "Loading modules: [identity] [architecture] [systems]",
    "Status: 17y/o Digital Architect — ALL SYSTEMS NOMINAL",
  ];

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 px-4 md:px-8 lg:px-16 xl:px-24 overflow-hidden">
      {/* Ambient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-cyan/8 rounded-full blur-[100px] animate-float pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/8 rounded-full blur-[100px] animate-float-delayed pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Terminal */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mb-10 p-4 bg-black/60 border border-white/8 rounded-xl backdrop-blur-sm max-w-xl"
        >
          <div className="flex gap-2 mb-3">
            <span className="w-3 h-3 rounded-full bg-red-500/70" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <span className="w-3 h-3 rounded-full bg-cyber-green/70" />
          </div>
          <TerminalTyper lines={termLines} onComplete={() => setTermDone(true)} />
        </motion.div>

        {/* Main Title — PLACEHOLDER: Replace with TextPressure from ReactBits */}
        <AnimatePresence>
          {termDone && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h1 className="font-display text-5xl md:text-7xl xl:text-9xl font-black tracking-tight leading-none mb-6">
                <span className="block text-white">SIDDHARTH</span>
                <span className="block cyber-text-gradient">DIGITAL</span>
                <span className="block text-white/20 text-stroke">ARCHITECT</span>
              </h1>
              <p className="font-mono text-neutral-400 text-sm md:text-base max-w-xl mb-10 leading-relaxed">
                17y/o systems builder. Turned a childhood gaming setup into a{" "}
                <span className="text-cyber-green">$30K micro-economy</span>. Now designing
                the interfaces between humans and digital systems.
              </p>
              <div className="flex flex-wrap gap-4">
                <GlowButton href="#projects" variant="cyan">VIEW PROJECTS →</GlowButton>
                <GlowButton href="#sahayak" variant="green">SAHAYAK KIT ↓</GlowButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="font-mono text-[10px] text-neutral-500 tracking-widest">SCROLL</span>
        <div className="w-px h-12 bg-gradient-to-b from-cyber-cyan to-transparent animate-pulse" />
      </div>
    </section>
  );
};

// ── Timeline ─────────────────────────────────────────────────
const TimelineItem = ({ year, title, desc, tag, index }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative flex gap-6 md:gap-10 items-start"
    >
      <div className="flex flex-col items-center flex-shrink-0">
        <div className="w-3 h-3 rounded-full bg-cyber-cyan shadow-[0_0_12px_rgba(0,209,255,0.8)] mt-1" />
        <div className="w-px flex-1 bg-gradient-to-b from-cyber-cyan/40 to-transparent min-h-[80px]" />
      </div>
      <GlassCard className="flex-1 p-5 mb-8 rounded-xl glass-card" glowColor="rgba(0,209,255,0.12)">
        <div className="flex items-center gap-3 mb-2">
          <span className="font-mono text-cyber-cyan text-xs tracking-widest">{year}</span>
          <span className="px-2 py-0.5 text-[10px] font-mono border border-cyber-green/30 text-cyber-green rounded bg-cyber-green/5">{tag}</span>
        </div>
        <h3 className="font-display text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-neutral-400 text-sm leading-relaxed">{desc}</p>
      </GlassCard>
    </motion.div>
  );
};

const Timeline = () => {
  const events = [
    { year: "2020", title: "The Digital Origin", tag: "GENESIS", desc: "Viral YouTuber at 13. Built and managed a $30K micro-economy using Google Play redemptions. Developed custom 'Regedits' and performance panels to optimize PC gaming latency — first contact with system architecture." },
    { year: "2022", title: "Community Architecture", tag: "SCALE ↑", desc: "Community Manager for hiskidxd (773K subscribers). Architected information hierarchy, role systems, and onboarding flows for thousands of daily users. Information design as a discipline." },
    { year: "2024", title: "Identity & Visual Systems", tag: "BRAND", desc: "Designed bespoke storefronts on Sellix.io. Hand-crafted every micro-asset — custom emojis, Discord embeds, brand identity — building professional trust through pixel-perfect design." },
    { year: "2025–26", title: "Automation + The Future", tag: "NOW →", desc: "Building automated commerce systems (Brainrot Robot), escrow protocols (Fern MM), and bridging physical and digital through the Sahayak Kit. Currently transitioning into Communication Design." },
  ];

  return (
    <Section id="origin" className="py-24 max-w-7xl mx-auto">
      <SectionLabel>// CHRONOLOGY</SectionLabel>
      <h2 className="font-display text-4xl md:text-5xl font-black text-white mb-12">
        THE ORIGIN<br /><span className="cyber-text-gradient">SEQUENCE</span>
      </h2>
      <div className="max-w-2xl">
        {events.map((e, i) => <TimelineItem key={e.year} {...e} index={i} />)}
      </div>
    </Section>
  );
};

// ── Bento Project Grid ───────────────────────────────────────
const ProjectCard = ({ title, subtitle, tag, desc, flow, accent = "cyan", span = "1", index }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const glowColors = { cyan: "rgba(0,209,255,0.15)", green: "rgba(57,255,20,0.12)", purple: "rgba(168,85,247,0.15)" };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={span === "2" ? "md:col-span-2" : ""}
    >
      {/* PLACEHOLDER: Wrap with TiltedScroll or SpotlightCard from ReactBits */}
      <GlassCard
        className="h-full p-6 rounded-2xl glass-card group cursor-default"
        glowColor={glowColors[accent]}
      >
        <div className="flex items-start justify-between mb-4">
          <span className={`font-mono text-[10px] tracking-widest px-2 py-1 rounded border ${
            accent === "cyan" ? "border-cyber-cyan/30 text-cyber-cyan bg-cyber-cyan/5" :
            accent === "green" ? "border-cyber-green/30 text-cyber-green bg-cyber-green/5" :
            "border-purple-400/30 text-purple-400 bg-purple-400/5"
          }`}>{tag}</span>
          <div className={`w-2 h-2 rounded-full animate-pulse ${accent === "cyan" ? "bg-cyber-cyan" : accent === "green" ? "bg-cyber-green" : "bg-purple-400"}`} />
        </div>
        <h3 className="font-display text-2xl font-black text-white mb-1 group-hover:text-cyber-cyan transition-colors duration-300">{title}</h3>
        <p className="font-mono text-xs text-neutral-500 mb-3">{subtitle}</p>
        <p className="text-neutral-400 text-sm leading-relaxed mb-5">{desc}</p>
        {flow && (
          <div className="border-t border-white/5 pt-4">
            <p className="font-mono text-[10px] text-neutral-600 mb-2 tracking-widest">USER FLOW</p>
            <div className="flex flex-wrap gap-1 items-center">
              {flow.map((step, i) => (
                <span key={i} className="flex items-center gap-1">
                  <span className="font-mono text-[10px] px-2 py-1 bg-white/4 border border-white/6 rounded text-neutral-300">{step}</span>
                  {i < flow.length - 1 && <span className="text-cyber-cyan/40 text-[10px]">→</span>}
                </span>
              ))}
            </div>
          </div>
        )}
      </GlassCard>
    </motion.div>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "hiskidxd Community",
      subtitle: "Information Architecture · 773K Members",
      tag: "COMMUNITY SYS",
      desc: "Architected the complete information hierarchy for a 773K-subscriber Discord ecosystem. Designed role systems, onboarding flows, and permission trees to manage thousands of daily concurrent users at scale.",
      flow: ["Member Join", "Onboarding Flow", "Role Assignment", "Permission Gate", "Community Loop"],
      accent: "cyan", span: "2", index: 0,
    },
    {
      title: "Fern MM Escrow",
      subtitle: "Trust Protocol · Litecoin",
      tag: "DEFI LOGIC",
      desc: "Custom middleman trust protocol for peer-to-peer Litecoin trades. Designed to make fraud structurally impossible through verified fund holds and cryptographic release conditions.",
      flow: ["Ticket", "Hold", "Verify", "Release"],
      accent: "green", span: "1", index: 1,
    },
    {
      title: "Brainrot Robot",
      subtitle: "Automated Commerce · Roblox",
      tag: "AUTOMATION",
      desc: "End-to-end automated Roblox commerce bot. Zero friction from stock alert to product delivery. Multi-blockchain checkout supporting Solana and Litecoin.",
      flow: ["Stock Notify", "Select Variant", "Checkout (SOL/LTC)", "DM Delivery"],
      accent: "purple", span: "1", index: 2,
    },
    {
      title: "Visual ID Systems",
      subtitle: "Brand Design · Sellix.io",
      tag: "IDENTITY",
      desc: "Bespoke storefront identities built from the pixel up. Custom emojis, Discord embed systems, and hand-crafted brand assets that convert visitors into buyers through design trust.",
      flow: ["Research", "Asset Build", "Embed System", "Brand Launch"],
      accent: "cyan", span: "1", index: 3,
    },
  ];

  return (
    <Section id="projects" className="py-24 max-w-7xl mx-auto">
      <SectionLabel>// PROJECT ARCHIVE</SectionLabel>
      <h2 className="font-display text-4xl md:text-5xl font-black text-white mb-12">
        AUTOMATED<br /><span className="cyber-text-gradient">ARCHITECTURE</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((p, i) => <ProjectCard key={i} {...p} />)}
      </div>
    </Section>
  );
};

// ── Sahayak Feature ──────────────────────────────────────────
const ChargeIndicator = ({ count = 7 }) => {
  const [active, setActive] = useState(count);
  return (
    <div className="flex flex-col gap-3">
      <p className="font-mono text-[10px] text-neutral-500 tracking-widest">CHARGE INTERFACE // RESOURCE MANAGEMENT</p>
      <div className="flex gap-2">
        {Array.from({ length: count }).map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i < active ? i : i + 1)}
            className={`flex-1 h-8 rounded transition-all duration-300 border ${
              i < active
                ? "bg-cyber-green/20 border-cyber-green shadow-[0_0_8px_rgba(57,255,20,0.4)]"
                : "bg-white/3 border-white/10"
            }`}
          />
        ))}
      </div>
      <p className="font-mono text-[10px] text-cyber-green">{active}/{count} CHARGES REMAINING — CLICK TO SIMULATE</p>
    </div>
  );
};

const Sahayak = () => {
  const specs = [
    { label: "THERMAL REFLECTIVE", value: "Vacuum-sealed flask with radiation-barrier coating. Maintains cold chain at 48°C ambient.", color: "cyan" },
    { label: "RAPID COOL PAD", value: "Phase-change material insert. Activated on contact. No power required.", color: "green" },
    { label: "1-SEC ACCESS", value: "Shoulder-strap mount with magnetic release. Designed for Rajasthan commute conditions.", color: "purple" },
    { label: "SMART INTERFACE", value: "7-charge modular resource tracking. Visual status at a glance.", color: "cyan" },
  ];

  return (
    <Section id="sahayak" className="py-24 max-w-7xl mx-auto">
      <SectionLabel>// PR-PI TASK / PHYSICAL SOLVING</SectionLabel>
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="font-display text-4xl md:text-5xl font-black text-white mb-2">SAHAYAK</h2>
          <p className="font-mono text-cyber-cyan text-sm tracking-widest mb-6">MODULAR HEAT-SURVIVAL KIT</p>
          <p className="text-neutral-400 leading-relaxed mb-8">
            Designed for the <span className="text-white font-medium">48°C Rajasthan commute</span>. A modular physical system that applies UX principles to survival gear — accessibility, feedback loops, and resource management baked into hardware.
          </p>
          <GlowButton href="#contact" variant="green">REQUEST DESIGN FILE →</GlowButton>
        </div>

        <GlassCard className="p-6 rounded-2xl glass-card border border-cyber-cyan/10" glowColor="rgba(0,209,255,0.15)">
          {/* Charge interface */}
          <div className="mb-6">
            <ChargeIndicator count={7} />
          </div>

          {/* Spec callouts */}
          <div className="grid grid-cols-1 gap-3">
            {specs.map(spec => (
              <div key={spec.label} className="flex gap-3 items-start p-3 rounded-lg bg-white/2 border border-white/5">
                <div className={`w-1 self-stretch rounded-full flex-shrink-0 ${
                  spec.color === "cyan" ? "bg-cyber-cyan" : spec.color === "green" ? "bg-cyber-green" : "bg-purple-400"
                }`} />
                <div>
                  <p className={`font-mono text-[10px] tracking-widest mb-1 ${
                    spec.color === "cyan" ? "text-cyber-cyan" : spec.color === "green" ? "text-cyber-green" : "text-purple-400"
                  }`}>{spec.label}</p>
                  <p className="text-neutral-400 text-xs leading-relaxed">{spec.value}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </Section>
  );
};

// ── Skills ───────────────────────────────────────────────────
const SkillCard = ({ icon, title, level, desc, index }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay: index * 0.08, duration: 0.4 }}
    >
      <GlassCard className="p-5 rounded-xl glass-card h-full" glowColor="rgba(0,209,255,0.12)">
        <div className="text-2xl mb-3">{icon}</div>
        <h4 className="font-display text-base font-bold text-white mb-1">{title}</h4>
        <div className="flex gap-1 mb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-500 ${i < level ? "bg-cyber-cyan shadow-[0_0_6px_rgba(0,209,255,0.6)]" : "bg-white/10"}`} />
          ))}
        </div>
        <p className="text-neutral-500 text-xs leading-relaxed">{desc}</p>
      </GlassCard>
    </motion.div>
  );
};

const Skills = () => {
  const skills = [
    { icon: "⚡", title: "System Logic", level: 5, desc: "Architecture of information flows, permission trees, and automated pipelines." },
    { icon: "🎬", title: "After Effects", level: 4, desc: "Motion graphics, kinetic typography, and UI transition design." },
    { icon: "✦", title: "Figma", level: 4, desc: "Component systems, auto-layout, and design tokens for scalable UI." },
    { icon: "⛓", title: "Blockchain UX", level: 4, desc: "Multi-chain checkout flows and trust protocol design for crypto commerce." },
    { icon: "🤖", title: "Automation", level: 5, desc: "Bot architecture, webhook systems, and zero-friction delivery pipelines." },
    { icon: "🎨", title: "Brand Identity", level: 5, desc: "Micro-asset creation, visual hierarchy, and conversion-focused design." },
    { icon: "💬", title: "Community Arch.", level: 5, desc: "Role systems, onboarding flows, and large-scale moderation logic." },
    { icon: "📐", title: "Communication Design", level: 4, desc: "Currently transitioning — bridging interfaces and motion physics." },
  ];

  return (
    <Section id="skills" className="py-24 max-w-7xl mx-auto">
      <SectionLabel>// CORE COMPETENCIES</SectionLabel>
      <h2 className="font-display text-4xl md:text-5xl font-black text-white mb-4">
        THE SKILL<br /><span className="cyber-text-gradient">MATRIX</span>
      </h2>
      <p className="text-neutral-500 font-mono text-sm mb-12 max-w-md">
        Bored of static design. Currently bridging the gap between interfaces and motion physics.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {skills.map((s, i) => <SkillCard key={i} {...s} index={i} />)}
      </div>
    </Section>
  );
};

// ── Footer / Contact ─────────────────────────────────────────
const Contact = () => (
  <Section id="contact" className="py-24 max-w-7xl mx-auto">
    <div className="text-center">
      <SectionLabel>// INITIATE CONNECTION</SectionLabel>
      <h2 className="font-display text-5xl md:text-7xl font-black mb-6">
        <span className="cyber-text-gradient">LET'S BUILD</span><br />
        <span className="text-white">SOMETHING.</span>
      </h2>
      <p className="text-neutral-400 max-w-md mx-auto mb-10 leading-relaxed">
        Open to collaboration, internships, and projects that sit at the intersection of systems thinking and visual design.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <GlowButton href="mailto:siddharth@architect.dev" variant="cyan">
          ✉ EMAIL ME
        </GlowButton>
        <GlowButton href="https://discord.com" variant="green">
          ◎ DISCORD
        </GlowButton>
      </div>
    </div>

    <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-neutral-600 font-mono text-xs">
      <span>SD:// DIGITAL ARCHITECT · 2026</span>
      <span className="flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-cyber-green animate-pulse" />
        ALL SYSTEMS NOMINAL
      </span>
    </div>
  </Section>
);

// ── App ──────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="bg-[#050505] min-h-screen text-white overflow-x-hidden">
      <CyberGrid />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <Timeline />
        <Projects />
        <Sahayak />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}
