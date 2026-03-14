import { motion } from "framer-motion";

interface SkillCategory {
  label: string;
  items: string[];
  color: string;
}

const skills: SkillCategory[] = [
  {
    label: "Languages & Data",
    items: ["Python", "R", "Java", "JavaScript", "SQL", "NoSQL", "Power BI", "Tableau"],
    color: "hsl(225 84% 54%)",
  },
  {
    label: "ML / AI",
    items: ["GenAI", "NLP", "Computer Vision", "RAG", "LLMs", "Time Series", "Anomaly Detection", "LoRA/PEFT", "Prompt Engineering"],
    color: "hsl(265 70% 58%)",
  },
  {
    label: "Frameworks",
    items: ["PyTorch", "TensorFlow", "Scikit-Learn", "Hugging Face", "LangChain", "LangGraph", "FAISS", "Pinecone", "OpenCV", "FastAPI"],
    color: "hsl(165 70% 42%)",
  },
  {
    label: "Cloud / DevOps",
    items: ["AWS", "GCP", "Azure", "Docker", "Kubernetes", "Spark", "Hadoop", "CI/CD", "Git"],
    color: "hsl(25 90% 55%)",
  },
  {
    label: "Healthcare AI",
    items: ["HL7/FHIR", "SNOMED CT", "UMLS", "ICD-10", "HIPAA Compliance", "Claims Adjudication"],
    color: "hsl(340 70% 55%)",
  },
  {
    label: "Certifications",
    items: ["Oracle AI/ML", "AWS Cloud Practitioner", "AWS Data Analytics", "AWS Machine Learning", "Microsoft Power BI"],
    color: "hsl(200 80% 50%)",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.19, 1, 0.22, 1] as const } },
};

const SkillsGrid = () => {
  return (
    <section className="mx-auto max-w-5xl px-6 py-[10vh]">
      <h2 className="font-mono-meta mb-10 text-primary">Capabilities</h2>
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {skills.map((cat) => (
          <motion.div
            key={cat.label}
            variants={item}
            className="card-surface rounded-lg border border-border p-5"
          >
            <div className="mb-3 flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: cat.color }}
              />
              <h3 className="font-mono text-xs uppercase tracking-widest text-foreground">
                {cat.label}
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {cat.items.map((s) => (
                <span
                  key={s}
                  className="rounded-md border border-border bg-background px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground transition-colors duration-200 hover:border-primary/30 hover:text-foreground"
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default SkillsGrid;
