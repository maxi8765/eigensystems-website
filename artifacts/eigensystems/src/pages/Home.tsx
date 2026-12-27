import { lazy, Suspense } from "react";
import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Products } from "../components/Products";

const Services = lazy(() => import("../components/Services").then(m => ({ default: m.Services })));
const Industries = lazy(() => import("../components/Industries").then(m => ({ default: m.Industries })));
const People = lazy(() => import("../components/People").then(m => ({ default: m.People })));
const Research = lazy(() => import("../components/Research").then(m => ({ default: m.Research })));
const Partners = lazy(() => import("../components/Partners").then(m => ({ default: m.Partners })));
const Contact = lazy(() => import("../components/Contact").then(m => ({ default: m.Contact })));
const Footer = lazy(() => import("../components/Footer").then(m => ({ default: m.Footer })));

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <Products />
        <Suspense fallback={null}>
          <Services />
          <Industries />
          <People />
          <Research />
          <Partners />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}
