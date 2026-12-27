import { motion } from "framer-motion";
import { Code2, Cpu, LineChart, Atom } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

export function Services() {
  const services = [
    {
      icon: <Atom className="w-10 h-10 text-primary" />,
      title: "Quantum Systems",
      description: "From educational quantum emulation devices to post-quantum cybersecurity hardware, we design and manufacture quantum systems deployed across five continents and in some of the world's most rigorous research environments."
    },
    {
      icon: <Code2 className="w-10 h-10 text-primary" />,
      title: "Software & SDK Development",
      description: "Full-stack quantum software, SDKs, and programming environments. We build the toolchains that make quantum computing accessible - from classroom curricula to professional cryptographic algorithm design."
    },
    {
      icon: <Cpu className="w-10 h-10 text-primary" />,
      title: "Hardware Engineering",
      description: "Custom hardware design and manufacturing with supply chains built in NSW. From GPU-accelerated emulation systems to consumer-grade quantum education devices, precision is non-negotiable."
    },
    {
      icon: <LineChart className="w-10 h-10 text-primary" />,
      title: "Engineering Consulting",
      description: "Expert guidance on quantum strategy, post-quantum migration, and technical architecture. We partner with finance, defense, and infrastructure sectors navigating the transition before Q-Day."
    }
  ];

  return (
    <section id="services" className="py-32 bg-background relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Uncompromising Capabilities</h2>
          <p className="text-lg text-muted-foreground">
            We don't build generic solutions. We engineer precision instruments tailored to the exact specifications of your operational reality.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
            >
              <Card className="h-full bg-card/50 border-border hover:border-primary/50 transition-all duration-300 group">
                <CardHeader>
                  <div className="mb-6 p-4 rounded-lg bg-background inline-block border border-border group-hover:bg-primary/10 transition-colors">
                    {service.icon}
                  </div>
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
