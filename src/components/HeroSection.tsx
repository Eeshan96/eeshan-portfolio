import { motion } from "framer-motion";
import profileImg from "@/assets/profile.png";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="mx-auto max-w-5xl px-6 py-[14vh]">
      <div className="flex flex-col-reverse items-start gap-12 md:flex-row md:items-center md:justify-between">
        <div className="flex-1">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
          >
            <span className="font-mono-meta text-primary">GEN AI / ML Engineer</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.19, 1, 0.22, 1] }}
            className="mt-4 max-w-[18ch] text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1.08] tracking-tight text-foreground"
          >
            Building intelligent systems for the{" "}
            <span className="gradient-text">modern web</span>.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.19, 1, 0.22, 1] }}
            className="mt-6 max-w-[52ch] text-base leading-relaxed text-muted-foreground"
          >
            Focused on production-grade LLM systems, multi-agent workflows,
            and scalable AI solutions that drive measurable business impact.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.19, 1, 0.22, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-foreground px-6 py-3 font-mono text-xs uppercase tracking-widest text-background transition-all duration-200 hover:bg-primary hover:shadow-lg"
            >
              Get in touch →
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 font-mono text-xs uppercase tracking-widest text-foreground transition-all duration-200 hover:border-primary hover:text-primary"
            >
              View projects
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.19, 1, 0.22, 1] }}
            className="mt-10 flex gap-6 border-t border-border pt-6"
          >
            <div>
              <span className="block font-mono text-2xl font-bold text-foreground">2+</span>
              <span className="font-mono-meta text-muted-foreground">Years Exp</span>
            </div>
            <div>
              <span className="block font-mono text-2xl font-bold text-foreground">3.53</span>
              <span className="font-mono-meta text-muted-foreground">GPA / 4.0</span>
            </div>
            <div>
              <span className="block font-mono text-2xl font-bold text-foreground">5</span>
              <span className="font-mono-meta text-muted-foreground">Certifications</span>
            </div>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          className="shrink-0"
        >
          <div className="relative">
            <div className="absolute -inset-1 rounded-full opacity-60 blur-lg" style={{ background: "var(--gradient-hero)" }} />
            <img
              src={profileImg}
              alt="Eeshan Bhamare"
              className="relative h-44 w-44 rounded-full border-4 border-card object-cover shadow-lg md:h-56 md:w-56"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
