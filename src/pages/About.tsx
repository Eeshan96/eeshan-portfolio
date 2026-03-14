import { motion } from "framer-motion";
import profileImg from "@/assets/profile.png";
import SkillsGrid from "@/components/SkillsGrid";
import EducationSection from "@/components/EducationSection";
import WorkLedger from "@/components/WorkLedger";
import PageLayout from "@/components/PageLayout";

const About = () => {
  return (
    <PageLayout>
      <section className="mx-auto max-w-5xl px-6 py-[12vh]">
        <div className="flex flex-col-reverse items-start gap-10 md:flex-row md:items-start">
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
            >
              <span className="font-mono-meta text-primary">About Me</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.19, 1, 0.22, 1] }}
              className="mt-4 text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-foreground"
            >
              Eeshan Bhamare
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.19, 1, 0.22, 1] }}
              className="mt-6 max-w-[65ch] text-base leading-relaxed text-muted-foreground"
            >
              GEN AI/ML Engineer with strong fundamentals in machine learning and hands-on
              experience building, optimizing, and deploying Python-based ML and LLM systems.
              Experienced with LangChain, multi-agent workflows, NoSQL databases, and end-to-end
              model lifecycle including data preprocessing, training, evaluation, and monitoring.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
              className="mt-4 max-w-[65ch] text-base leading-relaxed text-muted-foreground"
            >
              Skilled in deploying production-grade GenAI solutions and learning new tech stacks
              quickly, delivering scalable AI solutions that drive measurable business impact in
              fast-paced environments.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: [0.19, 1, 0.22, 1] }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a
                href="mailto:eeshanflp10@gmail.com"
                className="rounded-md border border-border bg-card px-3 py-1.5 font-mono text-xs text-primary transition-all duration-200 hover:border-primary hover:shadow-sm"
              >
                eeshanflp10@gmail.com
              </a>
              <a
                href="https://linkedin.com/in/eeshan96"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-border bg-card px-3 py-1.5 font-mono text-xs text-primary transition-all duration-200 hover:border-primary hover:shadow-sm"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://github.com/eeshan96"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-border bg-card px-3 py-1.5 font-mono text-xs text-primary transition-all duration-200 hover:border-primary hover:shadow-sm"
              >
                GitHub ↗
              </a>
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
                className="relative h-40 w-40 rounded-full border-4 border-card object-cover shadow-lg md:h-48 md:w-48"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <EducationSection />
      <WorkLedger />
      <SkillsGrid />
    </PageLayout>
  );
};

export default About;
