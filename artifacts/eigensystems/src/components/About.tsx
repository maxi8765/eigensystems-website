import { motion } from "framer-motion";

const paragraphs = [
  "Eigensystems applies quantum computing to real-world problems without building quantum hardware. The focus is on identifying where quantum methods provide practical advantage and delivering solutions that can be used today.",
  "The company works across education, enterprise, finance, banking, research, and direct-to-consumer channels. Solutions are developed on demand, with an emphasis on defining the problem first, then selecting and implementing the appropriate quantum or hybrid approach.",
  "Quokka is Eigensystems' quantum emulator device, providing 30 error-free qubits in a controlled local environment. Priced at US$395, it enables predictable execution without reliance on cloud-based systems.",
  "In parallel, Eigensystems conducts research into new algorithms, applications, and product concepts. This work feeds directly into both client solutions and commercial offerings.",
  "Working with partners, the objective is to enable the practical application of quantum computing by translating capability into usable systems and workflows.",
];

export function About() {
  return (
    <section id="about" className="py-24 bg-background border-t border-border">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-3">
              About
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              Quantum Computing<br />Applied to the Real World.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-5"
          >
            {paragraphs.map((p, i) => (
              <p key={i} className="text-muted-foreground leading-relaxed text-base">
                {p}
              </p>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
