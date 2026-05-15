import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useRef, useState, useEffect } from "react";

import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";

const ResizableNavbar = () => {
  const { scrollY } = useScroll();
  const [isCompact, setIsCompact] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const lastScrollY = useRef(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsCompact(latest > 80);
    const previous = lastScrollY.current;
    if (latest > previous && latest > 120) {
      setIsHidden(true);
    } else {
      setIsHidden(false);
    }
    lastScrollY.current = latest;
  });

  const navItems = [
    { name: "Features", link: "#features" },
    { name: "Analytics", link: "#analytics" },
    { name: "Pricing", link: "#pricing" },
  ];

  return (
    <div className="fixed inset-x-0 top-0 z-[100]">
      <motion.div
        animate={{
          width: isCompact ? "70%" : "100%",
          y: isHidden ? -120 : isCompact ? 10 : 0,
          opacity: isHidden ? 0 : 1,
          scale: isHidden ? 0.98 : 1,
        }}
        transition={{ type: "spring", stiffness: 140, damping: 22 }}
        className={`mx-auto ${isCompact ? "max-w-[1100px]" : "max-w-none"}`}
      >
        <motion.div
          animate={{
            paddingLeft: isCompact ? 24 : 32,
            paddingRight: isCompact ? 24 : 32,
            paddingTop: isCompact ? 12 : 16,
            paddingBottom: isCompact ? 12 : 16,
            borderRadius: isCompact ? 999 : 0,
            backgroundColor: isCompact ? "rgba(0,0,0,0.7)" : "rgba(0,0,0,0)",
            borderColor: isCompact
              ? "rgba(255,255,255,0.1)"
              : "rgba(255,255,255,0)",
            backdropFilter: isCompact ? "blur(24px)" : "blur(0px)",
          }}
          transition={{ type: "spring", stiffness: 140, damping: 22 }}
          className="relative flex items-center justify-between border"
        >
          <Link
            to="/"
            className="flex items-center gap-2 font-serif text-xl italic tracking-tighter"
          >
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            Pulse
          </Link>

          <div className="hidden lg:flex items-center gap-2 relative">
            {navItems.map((item, idx) => (
              <a
                key={item.name}
                href={item.link}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative text-[13px] text-white/50 hover:text-white px-4 py-2 transition-colors font-medium"
              >
                {hoveredIndex === idx && (
                  <motion.span
                    layoutId="nav-hover"
                    className="absolute inset-0 rounded-full bg-white/5"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.name}</span>
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <Link
              to="/login"
              className="text-[11px] uppercase tracking-widest text-white/40 hover:text-white"
            >
              Sign In
            </Link>
            <Link to="/signup">
              <Button className="bg-white text-black rounded-full px-6 h-10 text-xs font-bold hover:bg-white/90">
                Initialize
              </Button>
            </Link>
          </div>

          <button
            type="button"
            className="lg:hidden w-10 h-10 rounded-full border border-white/10 text-white/70 hover:text-white hover:border-white/20 transition-colors"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation"
          >
            <span className="block w-4 h-[2px] bg-current mx-auto" />
            <span className="block w-4 h-[2px] bg-current mx-auto mt-1" />
          </button>
        </motion.div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden mt-3 bg-black/90 border border-white/10 rounded-2xl p-6 space-y-6 backdrop-blur-2xl"
            >
              <div className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <a
                    key={`mobile-${item.name}`}
                    href={item.link}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-sm uppercase tracking-widest text-white/60 hover:text-white"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
              <div className="flex flex-col gap-3">
                <Link
                  to="/login"
                  className="text-xs uppercase tracking-widest text-white/40 hover:text-white"
                >
                  Sign In
                </Link>
                <Link to="/signup">
                  <Button className="w-full h-11">Initialize</Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export const LandingPage = () => {
  const containerRef = useRef(null);
  const [responseCount, setResponseCount] = useState(1294);
  const [analyticsCounts, setAnalyticsCounts] = useState({
    ingestion: 0,
    active: 0,
    completion: 0,
    velocity: 0,
  });
  const [livePolls, setLivePolls] = useState([
    {
      id: "poll-01",
      question: "What is your preferred project priority?",
      type: "Multiple Choice",
      options: [
        { label: "Performance", color: "bg-violet-400", count: 1195 },
        { label: "Security", color: "bg-blue-400", count: 796 },
        { label: "Design", color: "bg-teal-400", count: 512 },
        { label: "Usability", color: "bg-amber-400", count: 228 },
        { label: "Other", color: "bg-white/30", count: 116 },
      ],
    },
    {
      id: "poll-02",
      question: "How satisfied are you with the new update?",
      type: "Single Choice",
      options: [
        { label: "Very Satisfied", color: "bg-emerald-400", count: 995 },
        { label: "Satisfied", color: "bg-lime-400", count: 854 },
        { label: "Neutral", color: "bg-yellow-400", count: 569 },
        { label: "Dissatisfied", color: "bg-orange-400", count: 284 },
        { label: "Very Dissatisfied", color: "bg-red-400", count: 145 },
      ],
    },
  ]);

  
  useEffect(() => {
    const interval = setInterval(() => {
      setResponseCount((prev) => prev + Math.floor(Math.random() * 3));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const targets = {
      ingestion: 48291,
      active: 342,
      completion: 87,
      velocity: 24,
    };
    const duration = 2000;
    const start = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setAnalyticsCounts({
        ingestion: Math.floor(targets.ingestion * progress),
        active: Math.floor(targets.active * progress),
        completion: Math.floor(targets.completion * progress),
        velocity: Math.floor(targets.velocity * progress),
      });
      if (progress < 1) frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setLivePolls((prev) =>
        prev.map((poll) => {
          const options = poll.options.map((option) => ({ ...option }));
          const winnerIndex = Math.floor(Math.random() * options.length);
          const gain = 200 + Math.floor(Math.random() * 101);
          options[winnerIndex].count += gain;

          return { ...poll, options };
        }),
      );
    }, 1400);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      ref={containerRef}
      className="bg-[#0a0a0a] text-white selection:bg-white selection:text-black font-sans"
    >
      <ResizableNavbar />

      
      <section className="relative min-h-screen flex items-center pt-32 pb-20 px-6 max-w-7xl mx-auto overflow-hidden">
        <div className="absolute -top-48 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.06)_0%,transparent_70%)]" />
        <div className="relative grid lg:grid-cols-2 gap-16 items-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="z-10"
          >
            <Badge className="mb-8 bg-white/5 border-white/10 text-white/40 uppercase tracking-[0.2em] text-[10px] px-4 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 bg-white rounded-full mr-2 animate-pulse" />
              Real-Time Ingestion Active
            </Badge>
            <h1 className="text-6xl md:text-8xl font-light leading-[0.9] tracking-tighter mb-8">
              Real-Time Polling <br />
              <span className="font-serif italic text-white/40">
                Built for
              </span>{" "}
              <br />
              Modern Teams
            </h1>
            <p className="text-white/40 text-lg font-light max-w-md mb-10 leading-relaxed">
              Create elegant pulses, collect instant feedback, and analyze
              responses with cinematic precision.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/signup">
                <Button className="h-14 px-10 rounded-full text-sm font-bold bg-white text-black hover:scale-105 transition-transform">
                  Create Your First Pulse
                </Button>
              </Link>
              <Button
                variant="ghost"
                className="h-14 px-8 rounded-full border-white/10 text-white/60 hover:text-white group"
              >
                Live Demo{" "}
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </motion.div>

          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative bg-[#111] border border-white/10 rounded-[32px] p-8 shadow-2xl overflow-hidden">
              <div className="flex justify-between items-center mb-8">
                <span className="text-[11px] font-bold text-white/20 uppercase tracking-widest">
                  Quarterly Sync
                </span>
                <div className="flex items-center gap-2 bg-white/5 px-3 py-1 rounded-full border border-white/5">
                  <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                  <span className="text-[10px] font-bold uppercase">Live</span>
                </div>
              </div>
              <h3 className="text-lg font-medium mb-6">
                Preferred remote work setup?
              </h3>
              <div className="space-y-4">
                <MockupBar
                  label="Fully Remote"
                  percentage={48}
                  color="rgba(255,255,255,0.6)"
                />
                <MockupBar
                  label="Hybrid Model"
                  percentage={31}
                  color="rgba(255,255,255,0.3)"
                />
                <MockupBar
                  label="Office First"
                  percentage={12}
                  color="rgba(255,255,255,0.1)"
                />
              </div>

              <div className="grid grid-cols-3 gap-3 mt-10">
                <StatBox
                  label="Responses"
                  value={responseCount.toLocaleString()}
                />
                <StatBox label="Accuracy" value="99.4%" />
                <StatBox label="Latency" value="12ms" />
              </div>
            </div>

            
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 bg-[#181818] border border-white/20 p-4 rounded-2xl shadow-2xl backdrop-blur-xl"
            >
              <span className="text-[9px] uppercase tracking-widest text-white/30 font-bold">
                New Vote
              </span>
              <div className="text-xl font-bold mt-1">+1.2k</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      
      <section id="features" className="py-32 px-6">
        <div className="relative max-w-7xl mx-auto overflow-hidden">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.06)_0%,transparent_70%)]" />
          <div className="relative max-w-2xl">
            <div className="text-[10px] uppercase tracking-[0.4em] text-indigo-400 font-bold mb-6">
              Features
            </div>
            <h2 className="text-5xl md:text-6xl font-light tracking-tighter leading-tight">
              Everything you need <br />
              <span className="font-serif italic text-white/40">
                to understand
              </span>{" "}
              your audience
            </h2>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 auto-rows-[220px] gap-6 mt-16">
            <div className="md:col-span-2 bg-[#111] border border-white/10 rounded-[32px] p-10 h-full">
              <div className="w-11 h-11 rounded-2xl bg-indigo-500/10 border border-indigo-400/30 flex items-center justify-center text-indigo-300 text-xs mb-6">
                LX
              </div>
              <h3 className="text-xl font-bold tracking-tight mb-3">
                Live Poll Analytics
              </h3>
              <p className="text-sm text-white/40 leading-relaxed">
                Watch responses roll in the moment they are submitted. Real-time
                charts update automatically as participants engage.
              </p>
            </div>

            <div className="bg-[#111] border border-white/10 rounded-[32px] p-10 h-full">
              <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 flex items-center justify-center text-emerald-300 text-xs mb-6">
                AN
              </div>
              <h3 className="text-xl font-bold tracking-tight mb-3">
                Anonymous Voting
              </h3>
              <p className="text-sm text-white/40 leading-relaxed">
                Give respondents the freedom to answer honestly with anonymous
                or authenticated modes.
              </p>
            </div>

            <div className="md:row-span-2 bg-[#111] border border-white/10 rounded-[32px] p-10 h-full flex flex-col justify-center">
              <div className="w-11 h-11 rounded-2xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-300 text-xs mb-6">
                DP
              </div>
              <h3 className="text-xl font-bold tracking-tight mb-3">
                Dynamic Poll Builder
              </h3>
              <p className="text-sm text-white/40 leading-relaxed">
                Build multi-question polls with branching logic, ratings, and
                open-ended fields in minutes.
              </p>
            </div>

            <div className="bg-[#111] border border-white/10 rounded-[32px] p-10 h-full">
              <div className="w-11 h-11 rounded-2xl bg-rose-500/10 border border-rose-400/30 flex items-center justify-center text-rose-300 text-xs mb-6">
                RT
              </div>
              <h3 className="text-xl font-bold tracking-tight mb-3">
                Real-Time Updates
              </h3>
              <p className="text-sm text-white/40 leading-relaxed">
                Persistent connections keep every vote reflected instantly
                across all viewers.
              </p>
            </div>

            <div className="bg-[#111] border border-white/10 rounded-[32px] p-10 h-full">
              <div className="w-11 h-11 rounded-2xl bg-indigo-500/10 border border-indigo-400/30 flex items-center justify-center text-indigo-300 text-xs mb-6">
                EX
              </div>
              <h3 className="text-xl font-bold tracking-tight mb-3">
                Poll Expiry System
              </h3>
              <p className="text-sm text-white/40 leading-relaxed">
                Schedule polls to close automatically at a set time for
                time-boxed surveys.
              </p>
            </div>

            <div className="md:col-span-2 bg-[#111] border border-white/10 rounded-[32px] p-10 h-full">
              <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 flex items-center justify-center text-emerald-300 text-xs mb-6">
                PR
              </div>
              <h3 className="text-xl font-bold tracking-tight mb-3">
                Public Result Publishing
              </h3>
              <p className="text-sm text-white/40 leading-relaxed">
                Share beautiful result pages with a single link or export as
                high-res graphics.
              </p>
            </div>
          </div>
        </div>
      </section>

      
      <section id="analytics" className="py-32 px-6">
        <div className="max-w-7xl mx-auto bg-[#111] border border-white/5 rounded-[48px] p-12 lg:p-20 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.05)_0%,transparent_70%)]" />

          <div className="grid lg:grid-cols-2 gap-20 items-end mb-20 relative z-10">
            <div>
              <div className="text-[10px] font-black uppercase tracking-[0.4em] text-indigo-500 mb-4">
                Command Center
              </div>
              <h2 className="text-5xl md:text-6xl font-light tracking-tighter leading-tight">
                Cinematic <br />{" "}
                <span className="font-serif italic text-white/40">insight</span>{" "}
                dashboards
              </h2>
            </div>
            <p className="text-white/40 text-lg font-light leading-relaxed">
              Every data point is visualized with the same colors and logic used
              in your internal dashboard, providing a seamless transition from
              ingestion to decision.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 relative z-10">
            <AnalyticCard
              label="Total Ingestion"
              value={`${(analyticsCounts.ingestion / 1000).toFixed(1)}k`}
              delta="+12%"
              color="text-indigo-400"
            />
            <AnalyticCard
              label="Active Pulses"
              value={analyticsCounts.active.toLocaleString()}
              delta="+5"
              color="text-emerald-400"
            />
            <AnalyticCard
              label="Completion"
              value={`${analyticsCounts.completion}%`}
              delta="+8%"
              color="text-amber-400"
            />
            <AnalyticCard
              label="Avg. Velocity"
              value={`${analyticsCounts.velocity}ms`}
              delta="-4ms"
              color="text-rose-400"
            />
          </div>

          <div className="bg-[#050505] rounded-3xl p-8 border border-white/5 relative z-10">
            <div className="flex justify-between items-center mb-10">
              <span className="text-[11px] font-bold text-white/20 uppercase tracking-widest">
                Global Response Volume
              </span>
              <div className="flex gap-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-2 h-2 rounded-full bg-white/5" />
                ))}
              </div>
            </div>
            <div className="grid lg:grid-cols-2 gap-6">
              {livePolls.map((poll, index) => (
                <LivePollCard key={poll.id} poll={poll} index={index} />
              ))}
            </div>
          </div>
        </div>
      </section>

      
      <ProcessTimelineV2 />

      
      <section className="py-32 px-6 bg-[#050505]">
        <div className="relative max-w-7xl mx-auto overflow-hidden">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_top,rgba(244,63,94,0.05)_0%,transparent_70%)]" />
          <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
            <h2 className="text-6xl font-light tracking-tighter">
              The choice <br />
              of{" "}
              <span className="font-serif italic text-white/40">clarity</span>
            </h2>
            <p className="text-white uppercase tracking-[0.3em] text-[10px] font-bold mb-4">
              Trusted by 10k+ Operatives
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <TestimonialCard
              quote="Pulse replaced our legacy tools in a single day. The speed of ingestion is unmatched."
              author="Amara Chen"
              role="Head of People, Notion"
            />
            <TestimonialCard
              quote="The anonymity protocol unlocked insights we hadn't seen in years of corporate surveys."
              author="Marcus Lee"
              role="CTO, Linear"
            />
            <TestimonialCard
              quote="Beautiful enough to drop straight into a board deck without any post-processing."
              author="Sofia Rao"
              role="Founder, Campfire"
            />
          </div>
        </div>
      </section>

      
      <section className="py-40 text-center px-6">
        <div className="relative max-w-6xl mx-auto overflow-hidden">
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.05)_0%,transparent_70%)]" />
          <h2 className="text-7xl md:text-9xl font-light tracking-tighter mb-12 leading-none">
            Turn Feedback <br /> Into{" "}
            <span className="font-serif italic text-white/40">Insight</span>
          </h2>
          <div className="flex justify-center mt-6">
            <Link to="/signup">
              <Button className="h-12 px-10 rounded-full text-sm font-bold bg-white text-black hover:scale-105 transition-transform shadow-2xl">
                Start Creating Polls
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <PulseProFooter />
    </div>
  );
};

const footerLinks = {
  Pages: [
    { label: "All Polls", href: "#" },
    { label: "Analytics", href: "#" },
    { label: "Responses", href: "#" },
    { label: "Pricing", href: "#" },
    { label: "Blog", href: "#" },
  ],
  Socials: [
    { label: "Twitter", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "Discord", href: "#" },
    { label: "GitHub", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
  Register: [
    { label: "Sign Up", href: "#" },
    { label: "Login", href: "#" },
    { label: "Forgot Password", href: "#" },
  ],
};

const LogoIcon = () => (
  <div
    style={{
      width: 36,
      height: 36,
      background: "#fff",
      borderRadius: 8,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    }}
  >
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M3 10 Q5 4 10 4 Q15 4 17 10 Q15 16 10 16 Q5 16 3 10Z"
        stroke="#111"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="10" cy="10" r="2" fill="#111" />
    </svg>
  </div>
);

function LinkItem({ label, href }) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "block",
        color: hovered ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.38)",
        fontSize: "0.9rem",
        fontWeight: 400,
        letterSpacing: "0.01em",
        textDecoration: "none",
        transition: "color 0.22s ease",
        lineHeight: 1,
        paddingTop: "0.7rem",
        paddingBottom: "0.7rem",
        cursor: "pointer",
        fontFamily: "'DM Sans', 'Sora', 'Manrope', sans-serif",
      }}
    >
      {label}
    </a>
  );
}

const PulseProFooter = () => (
  <footer
    style={{
      background: "#000",
      width: "100%",
      position: "relative",
      overflow: "hidden",
      fontFamily: "'DM Sans', 'Sora', 'Manrope', sans-serif",
    }}
  >
    <div
      style={{
        width: "100%",
        height: "1px",
        background:
          "linear-gradient(to right, transparent 0%, rgba(255,255,255,0.1) 20%, rgba(255,255,255,0.1) 80%, transparent 100%)",
      }}
    />

    <div
      style={{
        maxWidth: 1280,
        margin: "0 auto",
        padding: "4.5rem 3rem 3rem 3rem",
        display: "flex",
        flexDirection: "row",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: "2rem",
        position: "relative",
        zIndex: 2,
      }}
      className="footer-inner"
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1.1rem",
          minWidth: 220,
          maxWidth: 320,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
          <LogoIcon />
          <span
            style={{
              color: "rgba(255,255,255,0.92)",
              fontSize: "1.05rem",
              fontWeight: 600,
              letterSpacing: "-0.01em",
              fontFamily: "'DM Sans', 'Sora', 'Manrope', sans-serif",
            }}
          >
            Pulse Pro
          </span>
        </div>
        <p
          style={{
            color: "rgba(255,255,255,0.28)",
            fontSize: "0.8rem",
            fontWeight: 400,
            lineHeight: 1.6,
            letterSpacing: "0.01em",
            margin: 0,
            fontFamily: "'DM Sans', 'Sora', 'Manrope', sans-serif",
          }}
        >
          © copyright Pulse Pro 2026. All rights reserved.
        </p>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "5rem",
          flexWrap: "wrap",
          justifyContent: "flex-end",
        }}
        className="footer-cols"
      >
        {Object.entries(footerLinks).map(([section, links]) => (
          <div
            key={section}
            style={{ display: "flex", flexDirection: "column", minWidth: 110 }}
          >
            <span
              style={{
                color: "rgba(255,255,255,0.75)",
                fontSize: "0.88rem",
                fontWeight: 600,
                letterSpacing: "0.01em",
                marginBottom: "0.55rem",
                fontFamily: "'DM Sans', 'Sora', 'Manrope', sans-serif",
              }}
            >
              {section}
            </span>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {links.map((link) => (
                <LinkItem
                  key={link.label}
                  label={link.label}
                  href={link.href}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>

    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        bottom: "-0.9em",
        marginbottom: "200px",
        left: "50%",
        transform: "translateX(-50%)",
        whiteSpace: "nowrap",
        pointerEvents: "none",
        zIndex: 1,
        userSelect: "none",
        lineHeight: 1,
      }}
    >
      <span
        style={{
          fontSize: "clamp(80px, 16vw, 220px)",
          fontWeight: 800,
          letterSpacing: "-0.04em",
          fontFamily: "'DM Sans', 'Sora', 'Manrope', sans-serif",
          display: "block",
          lineHeight: 0.88,
          background:
            "linear-gradient(to top , rgba(148,148,148,0.22) 40%, rgba(0,0,0,0) 100%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
          WebkitFontSmoothing: "antialiased",
          MozOsxFontSmoothing: "grayscale",
        }}
      >
        Pulse Pro
      </span>
    </div>

    <div
      style={{
        height: "6.5rem",
        position: "relative",
        zIndex: 0,
        paddingBottom: "200px",
      }}
    />

    <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');

        .footer-inner {
          flex-direction: row;
        }
        .footer-cols {
          gap: 5rem;
        }

        @media (max-width: 900px) {
          .footer-inner {
            flex-direction: column !important;
            align-items: flex-start !important;
            padding: 3rem 2rem 2rem 2rem !important;
          }
          .footer-cols {
            gap: 2.5rem !important;
            justify-content: flex-start !important;
          }
        }

        @media (max-width: 560px) {
          .footer-cols {
            gap: 2rem !important;
            flex-wrap: wrap !important;
          }
        }
      `}</style>
  </footer>
);

const MockupBar = ({ label, percentage, color }) => (
  <div className="space-y-2">
    <div className="flex justify-between text-[11px] font-medium text-white/40">
      <span>{label}</span>
      <span>{percentage}%</span>
    </div>
    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${percentage}%` }}
        transition={{ duration: 1.5, ease: "circOut" }}
        className="h-full"
        style={{ backgroundColor: color }}
      />
    </div>
  </div>
);

const StatBox = ({ label, value }) => (
  <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
    <div className="text-[10px] uppercase tracking-widest text-white/20 font-bold mb-1">
      {label}
    </div>
    <div className="text-lg font-bold tracking-tight">{value}</div>
  </div>
);

const AnalyticCard = ({ label, value, delta, color }) => (
  <div className="bg-[#181818] p-8 rounded-3xl border border-white/5 hover:border-white/10 transition-colors">
    <div className="text-[10px] uppercase tracking-widest text-white/30 font-bold mb-4">
      {label}
    </div>
    <div className="text-4xl font-light mb-2">{value}</div>
    <div className={`text-[10px] font-bold ${color}`}>{delta}</div>
  </div>
);

const AnimatedBar = ({ height, color }) => (
  <div className="flex-1 flex flex-col justify-end group cursor-pointer">
    <motion.div
      initial={{ height: 0 }}
      whileInView={{ height }}
      transition={{ duration: 1, ease: "backOut" }}
      className={`w-full rounded-t-lg opacity-40 group-hover:opacity-100 transition-opacity ${color}`}
    />
  </div>
);

const ProcessTimelineV2 = () => {
  const data = [
    {
      title: "01",
      heading: "Create",
      body: "Spin up a poll in minutes with structured inputs and instant previews.",
    },
    {
      title: "02",
      heading: "Deploy",
      body: "Share a secure link to collect votes across any channel.",
    },
    {
      title: "03",
      heading: "Analyze",
      body: "Watch responses stream into live dashboards without refreshes.",
    },
  ];

  return (
    <TimelineV2
      title="Three steps to clarity"
      subtitle="A compact flow from creation to insight."
      items={data}
    />
  );
};

const TimelineV2 = ({ title, subtitle, items }) => {
  const containerRef = useRef(null);
  const contentRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      const rect = contentRef.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [contentRef]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 60%"],
  });
  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <section className="py-32 px-6">
      <div ref={containerRef} className="relative max-w-7xl mx-auto">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.05)_0%,transparent_70%)]" />
        <div className="mb-16 max-w-2xl">
          <div className="text-[10px] uppercase tracking-[0.4em] text-emerald-400 font-bold mb-6">
            Process
          </div>
          <h2 className="text-5xl md:text-6xl font-light tracking-tighter">
            {title.split(" ").slice(0, 3).join(" ")} <br />
            <span className="font-serif italic text-white/40">
              {title.split(" ").slice(3).join(" ")}
            </span>
          </h2>
          <p className="text-sm text-white/40 mt-6 max-w-md">{subtitle}</p>
        </div>

        <div ref={contentRef} className="relative">
          {items.map((item) => (
            <div
              key={item.title}
              className="flex justify-start pt-10 md:pt-24 md:gap-6"
            >
              <div className="sticky flex flex-col md:flex-row z-40 items-center top-40 self-start max-w-xs lg:max-w-sm md:w-full">
                <div className="h-10 absolute left-16 w-10 rounded-full bg-black flex items-center justify-center border border-white/10">
                  <div className="h-3 w-3 rounded-full bg-white/20" />
                </div>
                <h3 className="hidden md:block text-2xl md:pl-28 md:text-6xl font-bold text-white/60">
                  {item.title}
                </h3>
              </div>

              <div className="relative pl-20 pr-4 md:pl-2 w-full">
                <h3 className="md:hidden block text-2xl mb-4 text-left font-bold text-white/60">
                  {item.title}
                </h3>
                <div className="bg-[#111] border border-white/10 rounded-3xl p-8">
                  <h4 className="text-xl font-bold tracking-tight">
                    {item.heading}
                  </h4>
                  <p className="text-sm text-white/40 mt-4 leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </div>
            </div>
          ))}

          <div
            style={{ height: `${height}px` }}
            className="absolute left-[83px] top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent via-emerald-400/20 to-transparent"
          >
            <motion.div
              style={{ height: heightTransform, opacity: opacityTransform }}
              className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-t from-emerald-400 via-emerald-300 to-transparent rounded-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const TestimonialCard = ({ quote, author, role }) => (
  <div className="bg-[#111] p-10 rounded-[32px] border border-white/5 flex flex-col justify-between h-80 hover:border-white/20 transition-all group">
    <p className="text-xl font-serif italic text-white/60 leading-relaxed group-hover:text-white transition-colors">
      "{quote}"
    </p>
    <div>
      <div className="font-bold text-sm">{author}</div>
      <div className="text-[10px] uppercase tracking-widest text-white/20 font-bold mt-1">
        {role}
      </div>
    </div>
  </div>
);

const LivePollCard = ({ poll, index }) => {
  const totalResponses = poll.options.reduce(
    (sum, option) => sum + option.count,
    0,
  );

  return (
    <div className="bg-[#0b0b0b] border border-white/10 rounded-3xl p-6 md:p-8">
      <div className="flex items-start justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-sm font-bold text-white/60">
            {String(index + 1).padStart(2, "0")}
          </div>
          <div>
            <div className="text-sm font-medium text-white/90">
              {poll.question}
            </div>
            <div className="text-[11px] text-white/40">{poll.type}</div>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] uppercase tracking-widest text-white/60">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Live
        </div>
      </div>

      <div className="space-y-5">
        {poll.options.map((option) => {
          const percent = totalResponses
            ? Math.round((option.count / totalResponses) * 100)
            : 0;
          return (
            <div key={option.label} className="space-y-2">
              <div className="flex items-center justify-between text-[12px] text-white/70">
                <div className="flex items-center gap-3">
                  <span className={`h-2 w-2 rounded-full ${option.color}`} />
                  <span>{option.label}</span>
                </div>
                <div className="flex items-center gap-4 text-white/50">
                  <span className="w-10 text-right">{percent}%</span>
                  <span className="w-12 text-right tabular-nums">
                    {option.count.toLocaleString()}
                  </span>
                </div>
              </div>
              <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  animate={{ width: `${percent}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={`h-full ${option.color}`}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between text-[11px] uppercase tracking-widest text-white/30">
        <span>Total Responses</span>
        <span className="text-white/70 tabular-nums">
          {totalResponses.toLocaleString()}
        </span>
      </div>
    </div>
  );
};
