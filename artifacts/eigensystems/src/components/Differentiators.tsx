import { motion } from "framer-motion";
import { ShieldCheck, Zap, Cog } from "lucide-react";

export function Differentiators() {
  const points = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-primary" />,
      title: "Security by Default",
      desc: "Built to defense-grade standards. We treat security as a foundational architectural constraint, not an afterthought."
    },
    {
      icon: <Zap className="w-6 h-6 text-primary" />,
      title: "Extreme Performance",
      desc: "Optimized down to the metal. We squeeze every ounce of capability out of modern compute environments."
    },
    {
      icon: <Cog className="w-6 h-6 text-primary" />,
      title: "Rigorous Methodology",
      desc: "Math-backed engineering. We measure, test, and mathematically verify systems before they ever reach production."
    }
  ];

  return (
    <section id="differentiators" className="py-32 bg-card border-y border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Engineering as an Exact Science.</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              In environments where failure is not an option, standard development practices fall short. Eigensystems operates with the precision of a research laboratory and the velocity of a modern tech firm.
            </p>
            <div className="space-y-8">
              {points.map((point, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-12 h-12 rounded-full bg-background border border-border flex items-center justify-center">
                      {point.icon}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{point.title}</h3>
                    <p className="text-muted-foreground">{point.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="aspect-square w-full rounded-2xl border border-border bg-background p-8 relative overflow-hidden">
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(#00F0FF 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
              <div className="absolute inset-0 bg-gradient-to-tr from-background via-transparent to-primary/10" />
              <div className="w-full h-full border border-primary/30 rounded-lg flex items-center justify-center relative z-10 backdrop-blur-sm bg-background/50">
                <div className="text-center">
                  <div className="text-6xl font-mono text-primary font-bold tracking-tighter mb-4">99.999%</div>
                  <div className="text-lg font-medium text-white tracking-widest uppercase">Target Reliability</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
