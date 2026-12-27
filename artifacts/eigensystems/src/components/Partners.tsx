import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import eduisLogo from "@assets/eduis-logo.svg";
import utsLogo from "@assets/uts-logo.svg";
import aqsnLogo from "@assets/aqsn-logo.webp";
import aspireLogo from "@assets/aspire-logo.webp";
import qurecaLogo from "@assets/qureca-logo.webp";
import classiqLogo from "@assets/classiq-logo.svg";
import amakilogo from "@assets/amaki-logo.webp";
import fbIdeasLogo from "@assets/Screenshot_2026-05-08_141034_1778213885093.webp";
import kioscLogo from "@assets/Screenshot_2026-05-08_141145_1778213885094.webp";
import oistLogo from "@assets/Screenshot_2026-05-08_141230_1778213885095.webp";
import sqaLogo from "@assets/Screenshot_2026-05-08_141333_1778213885096.webp";
import openQuantumLogo from "@assets/Screenshot_2026-05-08_141431_1778213885096.webp";
import gqgjLogo from "@assets/Screenshot_2026-05-08_141608_1778213885098.webp";
import diraqLogo from "@assets/Screenshot_2026-05-08_141652_1778213885099.webp";
import pasqalLogo from "@assets/Screenshot_2026-05-08_141718_1778213885099.webp";
import strangeworksLogo from "@assets/Screenshot_2026-05-08_142041_1778214081650.webp";
import quantonationLogo from "@assets/Screenshot_2026-05-08_142226_1778214192047.webp";
import lanacoLogo from "@assets/lanaco-logo.webp";

const partners = [
  {
    name: "Eduis",
    logo: eduisLogo,
    logoStyle: {},
    colorBg: false,
    description:
      "A cloud-based school management system trusted by over 500,000 users worldwide, designed to support educational institutions at both local and national levels. Eigensystems partners with Eduis to integrate quantum computing education directly into institutional platforms.",
    url: "https://eduisonline.com/en/home",
    tag: "Education Technology",
  },
  {
    name: "Centre for Quantum Software & Information, University of Technology Sydney",
    logo: utsLogo,
    logoStyle: {},
    colorBg: false,
    description:
      "Australia's foremost academic centre dedicated to the software and information-processing foundations of future quantum technologies. Eigensystems maintains deep research ties with QSI - the birthplace of the Quokka platform - spanning quantum algorithms, error correction, and quantum machine learning.",
    url: "https://www.uts.edu.au/research/centres/centre-quantum-software-and-information",
    tag: "Academic Research Partner",
  },
  {
    name: "Australian Quantum Software Network",
    logo: aqsnLogo,
    logoStyle: {},
    colorBg: true,
    description:
      "Australia's first not-for-profit dedicated to quantum algorithms, software, and theory. Co-founded by Eigensystems' own Prof. Simon J. Devitt, AQSN unites universities, research institutes, and industry to build Australia's quantum software ecosystem.",
    url: "https://quantumsoftware.org.au/",
    tag: "Quantum Research Network",
  },
  {
    name: "Aspire Knowledge & Skills India Pvt Ltd",
    logo: aspireLogo,
    logoStyle: {},
    colorBg: false,
    description:
      "A leading knowledge and skills development organisation delivering professional training and workforce capability programs. Eigensystems partners with Aspire to bring quantum literacy and applied quantum education to corporate and government workforces.",
    url: "https://www.aspireks.com/",
    tag: "Training & Development",
  },
  {
    name: "QURECA",
    logo: qurecaLogo,
    logoStyle: {},
    colorBg: false,
    description:
      "The global provider of quantum resources, training, and careers expertise. QURECA connects quantum talent and organisations worldwide, and partners with Eigensystems to accelerate quantum workforce development across industry and academia.",
    url: "https://www.qureca.com/",
    tag: "Quantum Workforce & Training",
  },
  {
    name: "Classiq",
    logo: classiqLogo,
    logoStyle: {},
    colorBg: false,
    description:
      "The leading quantum software platform enabling development of quantum circuits at a level of abstraction beyond what is manually possible. Eigensystems integrates the Classiq platform into the Quokka CryptoBox and quantum application development workflow, bridging high-level algorithm design with hardware execution.",
    url: "https://www.classiq.io/",
    tag: "Quantum Software Platform",
  },
  {
    name: "Diraq",
    logo: diraqLogo,
    logoStyle: {},
    colorBg: false,
    description:
      "A world-leading quantum computing company pioneering silicon-based quantum processors. Diraq's technology leverages existing semiconductor manufacturing infrastructure to build scalable quantum hardware. Eigensystems partners with Diraq to bridge hardware capability with applied quantum education and software solutions.",
    url: "https://diraq.com/",
    tag: "Quantum Hardware",
  },
  {
    name: "Pasqal",
    logo: pasqalLogo,
    logoStyle: {},
    colorBg: false,
    description:
      "A leading quantum computing company building neutral-atom quantum processors with industry-leading qubit counts. Pasqal's unique approach enables high-connectivity quantum circuits suited to optimisation, simulation, and machine learning applications. Eigensystems works with Pasqal to explore applied quantum use cases across its consulting and education practice.",
    url: "https://www.pasqal.com/",
    tag: "Quantum Hardware",
  },
  {
    name: "Open Quantum",
    logo: openQuantumLogo,
    logoStyle: {},
    colorBg: true,
    description:
      "An open-source and community-driven quantum initiative advancing accessible quantum computing tools, frameworks, and resources. Eigensystems collaborates with Open Quantum to support the development of open quantum software ecosystems and broaden participation in quantum technology worldwide.",
    url: "#",
    tag: "Open Source & Community",
  },
  {
    name: "Global Quantum Game Jam",
    logo: gqgjLogo,
    logoStyle: {},
    colorBg: true,
    description:
      "The world's premier quantum-themed game jam, bringing together developers, designers, and quantum scientists to create games that explore and communicate quantum concepts. Eigensystems partners with the Global Quantum Game Jam to promote quantum literacy through creative, playful engagement.",
    url: "#",
    tag: "Quantum Outreach",
  },
  {
    name: "Okinawa Institute of Science and Technology (OIST)",
    logo: oistLogo,
    logoStyle: {},
    colorBg: true,
    description:
      "A world-class graduate university and research institution in Okinawa, Japan, renowned for interdisciplinary science. OIST backs the Quantum Kids initiative - Eigensystems' program engaging students aged 11–14 in quantum technologies, programming, and content creation - lending scientific credibility and research depth to the program.",
    url: "https://www.oist.jp/",
    tag: "Research & Academic Partner",
  },
  {
    name: "Sydney Quantum Academy",
    logo: sqaLogo,
    logoStyle: {},
    colorBg: false,
    description:
      "A joint initiative of four leading Sydney universities - UNSW, University of Sydney, Macquarie University, and UTS - dedicated to building Australia's quantum workforce through education, training, and industry engagement. Eigensystems partners with SQA to develop and deliver quantum education programs that complement hands-on device-based learning.",
    url: "https://www.sydneyquantum.org/",
    tag: "Quantum Education & Workforce",
  },
  {
    name: "FB Ideas",
    logo: fbIdeasLogo,
    logoStyle: {},
    colorBg: true,
    description:
      "A creative and strategic partner supporting Eigensystems' outreach, communications, and education initiatives. FB Ideas contributes to the design and delivery of programs that bring quantum technology concepts to broader and more diverse audiences.",
    url: "#",
    tag: "Strategy & Creative",
  },
  {
    name: "KIOSC",
    logo: kioscLogo,
    logoStyle: {},
    colorBg: false,
    description:
      "An innovative education centre providing hands-on STEM learning experiences for students and schools. KIOSC partners with Eigensystems to bring quantum computing education into school communities, delivering real-device experiences that inspire the next generation of quantum-ready students.",
    url: "#",
    tag: "STEM Education",
  },
  {
    name: "Quantonation",
    logo: quantonationLogo,
    logoStyle: {},
    colorBg: false,
    description:
      "The world's leading deep-tech venture capital fund dedicated to quantum technologies and disruptive physics. Quantonation backs world-changing companies at the frontier of quantum computing, sensing, communications, and fundamental science. Eigensystems works with Quantonation to connect with the global quantum investment ecosystem and support the commercialisation of quantum technology.",
    url: "https://www.quantonation.com/",
    tag: "Quantum Venture Capital",
  },
  {
    name: "Strangeworks",
    logo: strangeworksLogo,
    logoStyle: {},
    colorBg: true,
    description:
      "A quantum computing platform company that brings clarity to complexity - helping enterprises navigate the quantum landscape and act with certainty. Strangeworks provides access to a broad ecosystem of quantum hardware and software, enabling organisations to explore, prototype, and deploy quantum solutions. Eigensystems partners with Strangeworks to extend its applied quantum reach across enterprise and government clients.",
    url: "https://strangeworks.com/",
    tag: "Quantum Platform",
  },
  {
    name: "Amaki Labs",
    logo: amakilogo,
    logoStyle: {},
    colorBg: false,
    description:
      "An educational centre in Kurashiki City, Okayama, Japan, providing unique English and STEAM courses for children aged 6–10. Together, Eigensystems and Amaki Labs have launched the Quantum Kids initiative - an innovative program engaging students aged 11–14 in quantum technologies, programming, and content creation, backed by the Okinawa Institute of Science and Technology (OIST).",
    url: "https://www.amakilabs.com/",
    tag: "Education Partner · Japan",
  },
  {
    name: "LANACO",
    logo: lanacoLogo,
    logoStyle: { filter: "invert(1)" },
    colorBg: false,
    description:
      "A comprehensive technology solutions company with 36 years of continuity, 250 technology experts, and over 2,000 clients - delivering services across infrastructure, software, and cybersecurity. Eigensystems partners with LANACO to bring quantum computing capability and education into enterprise and government digital transformation programmes.",
    url: "https://www.lanaco.com/en/home",
    tag: "Technology Solutions",
  },
];

export function Partners() {
  return (
    <section id="partners" className="py-24 bg-card border-t border-border">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-3">
            Ecosystem
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Strategic Partners.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {partners.map((partner, i) => (
            <motion.a
              key={partner.name}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group p-6 rounded-xl border border-border bg-background hover:border-primary/50 transition-all duration-300 flex flex-col gap-5"
            >
              <div className="flex items-start justify-between gap-3">
                {partner.logo ? (
                  partner.colorBg ? (
                    <div className="rounded-lg overflow-hidden shrink-0 flex items-center justify-center" style={{ width: "120px", height: "52px" }}>
                      <img
                        src={partner.logo}
                        alt={partner.name}
                        className="max-h-full max-w-full object-contain"
                        style={partner.logoStyle}
                        loading="lazy"
                        width={120}
                        height={52}
                      />
                    </div>
                  ) : (
                    <div className="bg-white rounded-lg overflow-hidden shrink-0 flex items-center justify-center px-3" style={{ width: "120px", height: "52px" }}>
                      <img
                        src={partner.logo}
                        alt={partner.name}
                        className="max-h-8 max-w-full w-auto object-contain"
                        style={partner.logoStyle}
                        loading="lazy"
                        width={120}
                        height={52}
                      />
                    </div>
                  )
                ) : (
                  <div className="rounded-lg border border-border overflow-hidden shrink-0 flex items-center justify-center px-3" style={{ width: "120px", height: "52px" }}>
                    <span className="text-white font-bold text-sm tracking-tight">{partner.name}</span>
                  </div>
                )}
                <ExternalLink className="w-4 h-4 text-muted-foreground/40 group-hover:text-primary transition-colors mt-1 shrink-0" />
              </div>

              <div>
                <span className="text-xs font-semibold text-primary/70 uppercase tracking-widest">
                  {partner.tag}
                </span>
                <h3 className="text-white font-semibold text-base mt-1.5 mb-2 leading-snug">
                  {partner.name}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {partner.description}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
