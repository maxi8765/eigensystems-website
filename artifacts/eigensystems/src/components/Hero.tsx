import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <picture>
          <source srcSet="/hero-bg.webp" type="image/webp" />
          <img
            src="/hero-bg.png"
            alt=""
            className="w-full h-full object-cover object-center opacity-40"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background" />
      </div>

      <div className="container relative z-10 mx-auto px-6 pt-12">
        <motion.div
          initial={{ opacity: 1, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            Quantum Computing <br />
            <span className="text-white/80">
              for the Real World.
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
            Eigensystems applies quantum computing without building quantum hardware. The company develops quantum applications, post-quantum cybersecurity tools, and engineering solutions for governments, corporations, research institutions, and individual users, supported by the Quokka quantum emulator platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" asChild className="bg-primary text-background hover:bg-primary/90 font-semibold px-8 h-14 text-lg">
              <a href="#contact">
                Partner With Us <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-border hover:bg-secondary h-14 px-8 text-lg">
              <a href="#services">Explore Capabilities</a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
