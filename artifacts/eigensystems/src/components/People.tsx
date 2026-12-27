import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";
import simonPhoto from "@assets/simon.webp";
import ianPhoto from "@assets/ian.webp";
import rameshPhoto from "@assets/ramesh.webp";
import chrisPhoto from "@assets/chris-ferrie.webp";

const people = [
  {
    name: "Prof. Simon J. Devitt",
    title: "Co-Founder & Director",
    affiliation: "Director, Centre for Quantum Software & Information · UTS",
    bio: "A world-leading researcher in scalable quantum computing with a PhD from the University of Melbourne. Co-founder of h-bar (the world's first quantum consultancy) and the Australian Quantum Software Network. He has won over $10M in research funding and advised multinationals, governments, and startups on quantum strategy since 2004.",
    photo: simonPhoto,
    initials: "SD",
    linkedin: "https://linkedin.com/in/simon-devitt-736313106/",
  },
  {
    name: "Prof. Chris Ferrie",
    title: "Co-Founder & Director",
    affiliation: "Associate Professor · University of Technology Sydney",
    bio: "Quantum physicist, co-founder and education lead of Quokka Computing. Chancellor's Research and ARC DECRA Fellow at the Centre for Quantum Software and Information. The #1 best-selling science author for kids with over 50 children's books on science, including the iconic Quantum Physics for Babies series.",
    photo: chrisPhoto,
    initials: "CF",
    linkedin: "https://www.linkedin.com/in/chris-ferrie-63993190/",
  },
  {
    name: "Ian A. Maxwell",
    title: "Chair",
    affiliation: "",
    bio: "Chemist, entrepreneur, and venture capitalist with a PhD in Physical & Theoretical Chemistry from the University of Sydney. Recognised as one of Australia's Top Inventors and recipient of the Rennie Memorial Medal. Partner at three venture capital firms, founded over 10 startups, with deep expertise in deep-tech commercialisation and IP strategy.",
    photo: ianPhoto,
    initials: "IM",
    linkedin: "https://www.linkedin.com/in/maxwellian/",
  },
  {
    name: "Ramesh Nagarajan",
    title: "Head of Quantum Education",
    affiliation: "PhD Candidate, Quantum AI & Cryptography · UTS",
    bio: "Entrepreneur and quantum technology commercialisation specialist with a background spanning cybersecurity, digital payments, and enterprise AI. Former Sales Lead at Outseer (RSA Security) and Oracle Financial Services across Asia-Pacific. Now leading quantum education deployment through the Quokka platform at Eigensystems.",
    photo: rameshPhoto,
    initials: "RN",
    linkedin: "https://linkedin.com/in/rameshnagy/",
  },
];

export function People() {
  return (
    <section id="people" className="py-32 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-3">
            The Team
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            People Behind the Platform.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {people.map((person, i) => (
            <motion.div
              key={person.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group flex flex-col"
            >
              <div className="relative mb-5 overflow-hidden rounded-xl aspect-square bg-card border border-border">
                {person.photo ? (
                  <img
                    src={person.photo}
                    alt={person.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 grayscale"
                    loading="lazy"
                    width={320}
                    height={320}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-primary/5">
                    <span className="text-5xl font-bold text-primary/80 tracking-tight">
                      {person.initials}
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <a
                  href={person.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-3 right-3 p-2 bg-primary text-background rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-primary/90"
                  aria-label={`${person.name} LinkedIn`}
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>

              <h3 className="text-lg font-bold text-white">{person.name}</h3>
              <p className="text-primary text-sm font-semibold mb-1">{person.title}</p>
              <p className="text-muted-foreground/70 text-xs mb-3">{person.affiliation}</p>
              <p className="text-muted-foreground text-sm leading-relaxed">{person.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
