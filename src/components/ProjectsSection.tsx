import { motion } from "framer-motion";

interface Project {
  title: string;
  tags: string[];
  bullets: string[];
  stat: string;
  statLabel: string;
}

const projects: Project[] = [
  {
    title: "Multimodal Guardian AI Detection System",
    tags: ["GenAI", "ML", "RoBERTa", "YOLOv8", "CNN-RNN"],
    bullets: [
      "Developed a unified multimodal deep-learning pipeline for detecting AI-generated text, PDFs, images, and videos; achieved 95%+ cross-modal accuracy.",
      "Performed threshold calibration, ablation studies, and robustness stress-testing, reducing manual verification workload by 70%.",
    ],
    stat: "95%+",
    statLabel: "Accuracy",
  },
  {
    title: "Online Voting System Using Face Recognition & OTP",
    tags: ["Computer Vision", "CNN", "Patent Filed"],
    bullets: [
      "Designed a secure identity-verification workflow integrating face recognition (98% accuracy), OTP validation, and liveness detection; reduced booth dependency by 80%.",
      "Applied CLAHE, illumination normalization, and CNN feature extraction achieving 98% precision across lighting and pose variations. Copyright/patent filing in India.",
    ],
    stat: "98%",
    statLabel: "Precision",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.19, 1, 0.22, 1] as const } },
};

const ProjectsSection = () => {
  return (
    <section className="mx-auto max-w-5xl px-6 py-[12vh]">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
      >
        <h2 className="font-mono-meta mb-2 text-primary">Projects & Publications</h2>
        <p className="mb-10 max-w-[50ch] text-sm text-muted-foreground">
          Selected work demonstrating expertise in AI/ML systems, computer vision, and deep learning.
        </p>
      </motion.div>
      <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="space-y-6">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            variants={item}
            className="card-surface group grid grid-cols-1 gap-6 rounded-lg border border-border p-6 md:grid-cols-12 md:p-8"
          >
            <div className="col-span-3 flex flex-col gap-4">
              <div className="inline-flex flex-col">
                <span className="gradient-text font-mono text-3xl font-bold">{project.stat}</span>
                <span className="font-mono-meta text-muted-foreground">{project.statLabel}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-border bg-background px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground transition-colors group-hover:border-primary/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="col-span-9">
              <motion.h3
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
                className="text-xl font-semibold tracking-tight text-foreground"
              >
                {project.title}
              </motion.h3>
              <ul className="mt-4 space-y-3">
                {project.bullets.map((b, j) => (
                  <li key={j} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default ProjectsSection;
