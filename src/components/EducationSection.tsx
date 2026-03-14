import { motion } from "framer-motion";

const education = [
  {
    period: "Aug 2024 — Dec 2025",
    school: "University at Buffalo",
    degree: "Master of Science in Artificial Intelligence",
    focus: "Algorithms, Cloud Computing, LLM, ML, Computer Vision",
    gpa: "3.53 / 4.0",
  },
  {
    period: "Aug 2020 — Jun 2024",
    school: "Savitribai Phule Pune University",
    degree: "B.E. in AI and Data Science",
    focus: "AI, ML, CV, NLP, Big Data, DS",
    gpa: "8.5 / 10",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.19, 1, 0.22, 1] as const } },
};

const EducationSection = () => {
  return (
    <section className="mx-auto max-w-5xl px-6 py-[10vh]">
      <h2 className="font-mono-meta mb-10 text-primary">Education</h2>
      <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="space-y-4">
        {education.map((edu, i) => (
          <motion.div
            key={i}
            variants={item}
            className="card-surface grid grid-cols-1 rounded-lg border border-border p-6 md:grid-cols-12"
          >
            <div className="col-span-3 mb-3 font-mono-meta text-muted-foreground md:mb-0 md:pt-1">
              {edu.period}
            </div>
            <div className="col-span-9">
              <h3 className="text-xl font-semibold tracking-tight text-foreground">{edu.school}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{edu.degree}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {edu.focus.split(", ").map((f) => (
                  <span
                    key={f}
                    className="rounded-md border border-border bg-background px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground"
                  >
                    {f}
                  </span>
                ))}
              </div>
              <div className="mt-4 inline-flex items-center gap-1.5 rounded-md border border-primary/20 bg-primary/5 px-3 py-1">
                <span className="font-mono text-xs font-semibold text-primary">GPA</span>
                <span className="font-mono text-xs text-foreground">{edu.gpa}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default EducationSection;
