import { motion } from "framer-motion";
import { Lock, Cpu, BookOpen, FlaskConical, Code2 } from "lucide-react";

const capabilities = [
  {
    icon: Lock,
    label: "Proprietary IP",
    title: "World's First Mobile Quantum Encryption Hardware Platform",
    description:
      "Eigensystems holds intellectual property for the world's first mobile quantum encryption hardware platform - a self-contained device enabling quantum-safe cryptographic operations in the field. Designed for defence, intelligence, and critical infrastructure environments where static hardware solutions are not viable.",
    status: "IP Registered",
  },
  {
    icon: Cpu,
    label: "Hardware Innovation",
    title: "Consumer Quantum Computing Device",
    description:
      "Pioneered the first commercially available, tangible quantum computing system - the Quokka. Developed from foundational research at the Centre for Quantum Software and Information (QSI) at UTS, the Quokka platform has been deployed in over 1,000 institutions across five continents.",
    status: "Commercially Deployed",
  },
  {
    icon: FlaskConical,
    label: "Applied Research",
    title: "Post-Quantum Cryptographic Systems",
    description:
      "Active research and development in post-quantum cryptographic algorithm design, stress-testing, and hardware integration. Our work spans NIST PQC candidate implementations and novel cryptographic schemes tailored to edge-compute and IoT environments.",
    status: "Active R&D",
  },
  {
    icon: BookOpen,
    label: "Academic Output",
    title: "Quantum Software & Algorithm Research",
    description:
      "Backed by 140+ peer-reviewed publications and $10M+ in competitive research funding, our academic research directly informs commercial product development - from error correction protocols to quantum software design standards.",
    status: "Ongoing",
  },
  {
    icon: Code2,
    label: "Active Development",
    title: "Quantum Compiler",
    description:
      "Eigensystems is building a quantum compiler - software that translates high-level quantum algorithms into optimised, hardware-executable instruction sets. The compiler sits at the critical junction between quantum software and physical execution, enabling programmes to run efficiently across different quantum architectures.",
    status: "In Development",
  },
];

export function Research() {
  return (
    <section id="research" className="py-32 bg-background border-t border-border">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-3">
            Research & IP
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white max-w-2xl">
            Capabilities Built on Genuine Science.
          </h2>
          <p className="text-muted-foreground text-lg mt-4 max-w-2xl">
            Our commercial products emerge from deep, original research. Eigensystems holds proprietary intellectual property across quantum hardware, cryptography, and education systems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {capabilities.map((cap, i) => {
            const Icon = cap.icon;
            return (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`p-8 rounded-xl border bg-card group hover:border-primary/40 transition-all duration-300 ${
                  i === 0 ? "border-primary/30 bg-primary/5" : "border-border"
                }`}
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-lg ${i === 0 ? "bg-primary/20" : "bg-background"}`}>
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
                      {cap.label}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 leading-snug">
                  {cap.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {cap.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
