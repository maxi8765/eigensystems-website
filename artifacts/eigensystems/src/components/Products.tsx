import { motion } from "framer-motion";
import { ExternalLink, Shield, Zap, BookOpen, Globe, Cpu, Lock, TrendingUp, Search, Users, BarChart2, Layers } from "lucide-react";
import { Button } from "./ui/button";
import quokkaDevice from "@assets/IMG_20260429_083136_1777447928924.jpg";
import cryptoboxDevice from "@assets/file_000000001c00724688c1767b8609377c_1777448461698.webp";
import joeyDevice from "@assets/file_00000000708071faa5d4655fa0757b2b_1778208842358.webp";
import quokkaPlatform from "@assets/Screenshot_2026-05-08_150739_1778216884432.webp";

const offerings = [
  {
    category: "Quantum Education",
    badge: "Shipping Now",
    badgeColor: "text-primary bg-primary/10 border-primary/20",
    icon: BookOpen,
    name: "Quokka",
    image: quokkaDevice,
    video: "/quokka-commercial.mp4",
    description:
      "The world's leading quantum computing education system - and the only one that puts a tangible, real quantum computer in your hands. Unlike software simulators, Quokka is a physical 30-qubit device you can hold, program, and experiment with. Eigensystems manages the largest global network of deployed quantum computing systems of any company on the planet.",
    details: [
      { icon: Cpu, label: "Emulation", value: "30 Qubit" },
      { icon: Globe, label: "Deployed in", value: "AU, NZ, JP, IN, FI" },
      { icon: BookOpen, label: "Audience", value: "High school → Research" },
      { icon: Zap, label: "Price", value: "US$395" },
    ],
    cta: { label: "Visit Quokka Computing", href: "https://www.quokkacomputing.com/", external: true, primary: true },
    buyCta: { label: "Buy your Quokka here", href: "https://www.quokkacomputing.com/category/all-products", external: true },
    testId: "button-quokka",
  },
  {
    category: "Quantum Education Software",
    badge: "Live Platform",
    badgeColor: "text-primary bg-primary/10 border-primary/20",
    icon: Layers,
    name: "Quokka Computing Platform",
    image: quokkaPlatform,
    description:
      "A hybrid education system that powers the entire Quokka device ecosystem. Course delivery, curricula, and content management run in the cloud - accessible from any browser. Quantum calculations, however, are performed locally on the Quokka device itself, providing real on-device computation rather than cloud simulation. The platform takes learners from zero quantum knowledge through to hands-on circuit design and algorithm development - supported by Eigensystems' extensive library of quantum education resources. The platform is soon receiving a major upgrade, adding a dedicated Learning Management System (LMS) and Project Management System to support institutions, educators, and corporate teams at scale.",
    details: [
      { icon: Globe, label: "Architecture", value: "Hybrid" },
      { icon: BookOpen, label: "Content", value: "Curricula & Courses" },
      { icon: Layers, label: "Devices", value: "Puck & Joey" },
      { icon: Users, label: "Audience", value: "All levels & sectors" },
    ],
    cta: { label: "Visit Quokka Computing", href: "https://www.quokkacomputing.com/", external: true, primary: true },
    testId: "button-quokka-platform",
  },
  {
    category: "Quantum Education",
    badge: "In Development",
    badgeColor: "text-white/70 bg-white/10 border-white/20",
    icon: Zap,
    name: "Quokka Joey",
    image: joeyDevice,
    description:
      "Quantum computing education in your pocket. The Quokka Joey is a USB-sized quantum emulator designed to bring hands-on quantum computing to a wider audience - from high school classrooms and cost-sensitive tertiary institutions to retail customers exploring quantum for the first time and corporate teams building internal quantum literacy. The Joey interacts directly with Eigensystems' extensive quantum literacy and education software, providing a seamless end-to-end learning experience at a price point that removes the traditional barriers to entry. Same mission as the Quokka Puck. Smaller size. Broader reach.",
    details: [
      { icon: Cpu, label: "Emulation", value: "10 Qubit" },
      { icon: BookOpen, label: "Target", value: "High Schools" },
      { icon: Zap, label: "Form factor", value: "Pocket-Sized USB" },
      { icon: Globe, label: "Access", value: "Affordable" },
    ],
    cta: { label: "Register Interest", href: "#contact", external: false, primary: false },
    testId: "button-joey",
  },
  {
    category: "Post-Quantum Security",
    badge: "In Development",
    badgeColor: "text-white/70 bg-white/10 border-white/20",
    icon: Shield,
    name: "Quokka CryptoBox",
    image: cryptoboxDevice,
    description:
      "The world's only self-contained device for training developers to design and stress-test post-quantum cryptographic schemes. As Q-Day approaches - now estimated by Google at 2029 - the CryptoBox gives finance, defense, and infrastructure organisations the tools to build and assess their own quantum-safe solutions.",
    details: [
      { icon: Shield, label: "Target threat", value: "Learning With Errors" },
      { icon: Cpu, label: "Hardware", value: "High-perf GPU" },
      { icon: Lock, label: "Includes", value: "RSA & EC attack demos" },
      { icon: Zap, label: "Partner", value: "Classiq Platform" },
    ],
    cta: { label: "Enquire About CryptoBox", href: "#contact", external: false, primary: false },
    pdfCta: { label: "Download Product Brief", href: "/cryptobox-product-brief.pdf" },
    testId: "button-cryptobox",
  },
  {
    category: "Quantum Technology Consulting",
    badge: "World's First",
    badgeColor: "text-primary bg-primary/10 border-primary/20",
    icon: Search,
    name: "h-bar",
    description:
      "The world's first consultancy firm dedicated exclusively to quantum information and quantum technology. Quantum technology exploits the interface between physics, engineering, computer science, and mathematics - and h-bar's team has over 30 years of experience, having personally invented many of the system architectures, control techniques, and analysis methods for small-scale quantum technology, quantum communication networks, and large-scale quantum computation. We advise and assist investors, governments, companies, and research institutes to navigate this exciting but complex field with confidence.",
    details: [
      { icon: TrendingUp, label: "Due diligence", value: "$100M+ USD in deals" },
      { icon: Users, label: "Startups advised", value: "20+ worldwide" },
      { icon: Globe, label: "IP portfolios", value: "15+ institutions" },
      { icon: Search, label: "Coverage", value: "Full spectrum" },
    ],
    cta: { label: "Visit h-bar", href: "https://www.h-bar.com.au/", external: true, primary: true },
    testId: "button-hbar",
  },
  {
    category: "Investment Advisory",
    badge: "Advisory",
    badgeColor: "text-primary bg-primary/10 border-primary/20",
    icon: BarChart2,
    name: "Quantum Investment Consulting",
    description:
      "Rigorous technical guidance for venture capital funds and corporate R&D divisions navigating the quantum technology sector. What sets us apart is the rare combination of deep quantum knowledge and deep investment experience. Our team includes world-leading quantum physicists and engineers who have personally invented foundational quantum technologies - paired with Ian Maxwell, who has served as Investment Director at three venture capital firms and founded over 10 companies. This dual expertise means we evaluate quantum opportunities with both scientific rigour and commercial realism. We provide independent due diligence, portfolio strategy, IP assessment, and national quantum strategy advisory - grounded in decades of first-hand expertise in the field, not surface-level analysis.",
    details: [
      { icon: BarChart2, label: "Services", value: "Due diligence, strategy" },
      { icon: TrendingUp, label: "Clients", value: "VC funds, corporations" },
      { icon: Globe, label: "Scope", value: "Global coverage" },
      { icon: Users, label: "Team", value: "World-leading experts" },
    ],
    cta: { label: "Talk to Our Advisors", href: "#contact", external: false, primary: false },
    testId: "button-investment",
  },
];

export function Products() {
  return (
    <section id="products" className="py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-primary" />
            Products & Services
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            The Full Quantum Stack
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From classroom hardware to government advisory - Eigensystems delivers end-to-end quantum capability across products, cybersecurity, consulting, and investment.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16 p-8 md:p-10 rounded-2xl border border-border bg-card/60 backdrop-blur-sm relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-1 h-full bg-primary rounded-l-2xl" />
          <p className="text-primary font-semibold uppercase tracking-widest text-xs mb-4">Our Education Philosophy</p>
          <blockquote className="text-2xl md:text-3xl font-bold text-white leading-snug mb-4">
            "Doing beats watching. A quantum computer in a student's hands - not on a screen - is how the next generation learns."
          </blockquote>
          <p className="text-muted-foreground leading-relaxed max-w-3xl">
            We believe project-based learning outperforms static classroom lecturing. Hands-on access to a real quantum device drives <span className="text-white font-semibold">up to 300% more student engagement</span> compared to cloud software experiences - because when students can hold, program, and experiment with a physical quantum computer, quantum stops being abstract and starts being real.
          </p>
        </motion.div>

        {/* Evidence / Data strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-16"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { stat: "24%", label: "Av. Higher engagement vs online-only", sub: "A/B study, matched cohorts" },
              { stat: "4.6 / 5", label: "Physical interaction score", sub: "vs 3.2 for online cohort" },
              { stat: "6.07 / 7", label: "Course satisfaction", sub: "Field pilot, India 2026" },
              { stat: "66.7%", label: "Students wanted more Quokka time", sub: "Top feedback from field pilot" },
            ].map(({ stat, label, sub }) => (
              <div key={stat} className="rounded-xl border border-border bg-card/60 backdrop-blur-sm p-5 flex flex-col gap-1">
                <span className="text-3xl font-bold text-white leading-none">{stat}</span>
                <span className="text-sm font-medium text-white/80 leading-snug mt-1">{label}</span>
                <span className="text-xs text-muted-foreground mt-1">{sub}</span>
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-border bg-card/40 px-6 py-4 flex flex-col sm:flex-row sm:items-center gap-4">
            <p className="text-sm text-muted-foreground italic leading-relaxed flex-1">
              <span className="text-white/70 not-italic font-semibold">From the field:</span>{" "}
              "Over 70% of students recommended increasing the duration or complexity of the Quokka practical sessions. They didn't want less. They wanted more."
              <span className="ml-2 text-white/40 not-italic">- Partner University Pilot Feedback, March 2026 (n = 35)</span>
            </p>
            <a
              href="/quokka-product-brief.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 text-xs font-semibold text-primary border border-primary/30 rounded-lg px-4 py-2 hover:bg-primary/10 transition-colors duration-200 whitespace-nowrap"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
              </svg>
              Read the Whitepaper
            </a>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {offerings.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative rounded-2xl border border-border bg-card/60 backdrop-blur-sm overflow-hidden hover:border-primary/40 transition-all duration-500 flex flex-col"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="p-8 md:p-10 relative z-10 flex flex-col flex-1">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
                        <Icon className="w-7 h-7 text-primary" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-primary uppercase tracking-widest mb-1">
                          {item.category}
                        </div>
                        <h3 className="text-2xl font-bold text-white">{item.name}</h3>
                      </div>
                    </div>
                    {item.badge && (
                      <div className={`px-2 py-1 rounded text-xs font-medium border shrink-0 ${item.badgeColor}`}>
                        {item.badge}
                      </div>
                    )}
                  </div>

                  <p className="text-muted-foreground text-base leading-relaxed mb-8">
                    {item.description}
                  </p>

                  {"video" in item && item.video && (
                    <div className="mb-4 rounded-xl overflow-hidden border border-border/50">
                      <video
                        src={item.video}
                        className="w-full"
                        autoPlay
                        muted
                        loop
                        playsInline
                      />
                    </div>
                  )}
                  {"image" in item && item.image && (
                    <div className="mb-8 rounded-xl overflow-hidden border border-border/50">
                      <img
                        src={item.image}
                        alt={`${item.name} device`}
                        className="w-full object-cover"
                        loading="lazy"
                        width={800}
                        height={600}
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3 mb-8">
                    {item.details.map(({ icon: DIcon, label, value }) => (
                      <div key={label} className="bg-background/50 rounded-lg p-3 border border-border/50">
                        <div className="flex items-center gap-2 mb-1">
                          <DIcon className="w-3.5 h-3.5 text-primary shrink-0" />
                          <span className="text-xs text-muted-foreground truncate">{label}</span>
                        </div>
                        <div className="text-sm font-semibold text-white">{value}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-col gap-2">
                    {item.cta.primary ? (
                      <Button
                        asChild
                        className="w-full bg-primary text-background hover:bg-primary/90 font-semibold h-12"
                        data-testid={item.testId}
                      >
                        <a
                          href={item.cta.href}
                          {...(item.cta.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                          {item.cta.label}
                          {item.cta.external && <ExternalLink className="ml-2 w-4 h-4" />}
                        </a>
                      </Button>
                    ) : (
                      <Button
                        asChild
                        variant="outline"
                        className="w-full border-primary/40 text-primary hover:bg-primary/10 font-semibold h-12"
                        data-testid={item.testId}
                      >
                        <a href={item.cta.href}>
                          {item.cta.label}
                        </a>
                      </Button>
                    )}
                    {"buyCta" in item && item.buyCta && (
                      <Button
                        asChild
                        variant="outline"
                        className="w-full border-primary/40 text-primary hover:bg-primary/10 font-semibold h-12"
                      >
                        <a href={item.buyCta.href} target="_blank" rel="noopener noreferrer">
                          {item.buyCta.label}
                          <ExternalLink className="ml-2 w-4 h-4" />
                        </a>
                      </Button>
                    )}
                    {"pdfCta" in item && item.pdfCta && (
                      <Button
                        asChild
                        variant="outline"
                        className="w-full border-primary/40 text-primary hover:bg-primary/10 font-semibold h-12"
                      >
                        <a href={item.pdfCta.href} download>
                          <svg xmlns="http://www.w3.org/2000/svg" className="mr-2 w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><polyline points="9 15 12 18 15 15"/>
                          </svg>
                          {item.pdfCta.label}
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 p-6 rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm flex flex-col md:flex-row items-center gap-4 justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse shrink-0" />
            <p className="text-sm text-muted-foreground">
              <span className="text-white font-semibold">Q-Day Alert:</span> Google revised its estimate of the quantum threat from 2035 to{" "}
              <span className="text-primary font-semibold">2029</span>. The window to migrate to post-quantum cryptography is narrowing. Act now.
            </p>
          </div>
          <Button asChild variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/10 shrink-0">
            <a href="#contact">Talk to us</a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
