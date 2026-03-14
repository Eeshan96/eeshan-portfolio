import { motion } from "framer-motion";

interface WorkEntry {
  period: string;
  title: string;
  company: string;
  location: string;
  bullets: string[];
  tags: string[];
}

const workData: WorkEntry[] = [
  {
    period: "Mar 2026 — Present",
    title: "Gen AI Developer Intern",
    company: "Cotiviti",
    location: "South Jordan, Utah",
    bullets: [
      "Developing multi-agent RAG pipelines using LangChain, LangGraph, FAISS, and Pinecone to automate CPT code mapping and claims validation for 10,000+ monthly claims, targeting 40% reduction in manual workload.",
      "Built FastAPI microservices on AWS to ingest and normalize 500+ unstructured healthcare claim documents with HIPAA-compliant security, cutting feature delivery cycles by 35%.",
      "Developing LoRA/PEFT fine-tuned LLMs with clinical NLP models for automated prior authorization and EOB generation, targeting 30% hallucination reduction.",
    ],
    tags: ["LangChain", "LangGraph", "FAISS", "FastAPI", "AWS", "LoRA/PEFT"],
  },
  {
    period: "Sep 2025 — Mar 2026",
    title: "Gen-AI ML Software Intern",
    company: "Simple Ticket",
    location: "Palm City, Florida",
    bullets: [
      "Enhanced LLM chatbot performance for 10,000 users, achieving 30% lift in correct answers and 25% reduction in fallbacks with hybrid RAG and guardrails.",
      "Built production-grade document-intelligence pipeline ingesting 1,000+ unstructured PDFs with OCR, layout parsing, and semantic embeddings, cutting delivery cycles by 40%.",
      "Designed meeting-notes intelligence system with ASR (Whisper/AWS Transcribe) and summarization, contributing to $50,000+ in revenue gains.",
    ],
    tags: ["Kubernetes", "LangGraph", "Whisper", "RAG", "Anomaly Detection"],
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

const WorkLedger = () => {
  return (
    <section className="mx-auto max-w-5xl px-6 py-[10vh]">
      <h2 className="font-mono-meta mb-10 text-primary">Work Experience</h2>
      <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}>
        {workData.map((entry, i) => (
          <motion.div
            key={i}
            variants={item}
            className="group grid grid-cols-1 border-t border-border py-8 transition-all duration-300 hover:bg-card hover:px-4 md:grid-cols-12"
            style={{ borderRadius: "var(--radius)" }}
          >
            <div className="col-span-3 mb-3 font-mono-meta text-muted-foreground md:mb-0 md:pt-1">
              {entry.period}
            </div>
            <div className="col-span-9">
              <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                <h3 className="text-xl font-semibold tracking-tight text-foreground">
                  {entry.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-primary">{entry.company}</p>
                <p className="font-mono-meta mt-0.5 text-muted-foreground">{entry.location}</p>
              </motion.div>
              <ul className="mt-4 space-y-2">
                {entry.bullets.map((b, j) => (
                  <li key={j} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {entry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-border bg-card px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground transition-colors duration-200 group-hover:border-primary/20 group-hover:text-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default WorkLedger;
