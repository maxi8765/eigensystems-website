import { motion } from "framer-motion";
import { Shield, Plane, Zap, Building2, Landmark, FlaskConical, Atom, GraduationCap, Microscope } from "lucide-react";

const industries = [
  {
    icon: GraduationCap,
    name: "Education",
    description:
      "Quantum literacy is Eigensystems' primary commercial mission right now. Schools, universities, and training organisations worldwide deploy the Quokka platform to give students hands-on experience with real quantum hardware - building the workforce that the quantum industry urgently needs.",
    featured: true,
  },
  {
    icon: Landmark,
    name: "Finance & Banking",
    description:
      "We create bespoke, on-demand quantum education content for banks, asset managers, and financial institutions - tailored to your teams, your language, and your risk horizon. From post-quantum cryptography and Q-Day threat readiness to quantum-enhanced risk modelling and portfolio optimisation, we build the understanding your organisation needs to act before the window closes.",
  },
  {
    icon: Shield,
    name: "Defence & Government",
    description:
      "Securing national infrastructure and classified communications with post-quantum cryptographic hardware and expert advisory for government agencies and defence primes.",
  },
  {
    icon: Atom,
    name: "Chemistry & Materials",
    description:
      "Quantum simulation of molecular systems accelerates drug discovery, catalyst design, and materials science - use cases where classical compute reaches fundamental limits.",
  },
  {
    icon: FlaskConical,
    name: "Life Sciences",
    description:
      "Quantum-enhanced genomics, protein folding, and pharmaceutical R&D pipelines that compress timelines from years to months.",
  },
  {
    icon: Zap,
    name: "Energy",
    description:
      "Optimising power grids, modelling battery chemistries, and accelerating clean energy R&D through quantum computation and consulting.",
  },
  {
    icon: Plane,
    name: "Aerospace",
    description:
      "Trajectory optimisation, structural simulation, and mission-critical communications hardened with quantum-secure protocols.",
  },
  {
    icon: Building2,
    name: "Infrastructure",
    description:
      "Logistics, supply-chain optimisation, and critical national infrastructure security underpinned by quantum algorithms and hardware.",
  },
  {
    icon: Microscope,
    name: "Research",
    description:
      "National laboratories, research institutes, and academic centres use Eigensystems hardware and consulting to push the boundaries of quantum algorithms, error correction, and applied quantum science.",
  },
];

export function Industries() {
  return (
    <section id="industries" className="py-32 bg-card border-t border-border">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-3">
            Sectors We Serve
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Trusted Across Critical Industries.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {industries.map((industry, idx) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                className={`p-6 rounded-xl border transition-colors group hover:border-primary/50 ${
                  industry.featured
                    ? "border-primary/40 bg-primary/5 lg:col-span-2"
                    : "border-border bg-background"
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2 rounded-lg ${industry.featured ? "bg-primary/20" : "bg-card"}`}>
                    <Icon className={`w-5 h-5 ${industry.featured ? "text-primary" : "text-primary/70"}`} />
                  </div>
                  <h3 className="font-bold text-white text-base">{industry.name}</h3>
                  {industry.featured && (
                    <span className="ml-auto text-xs font-semibold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full">
                      Priority Focus
                    </span>
                  )}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {industry.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
