import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Product from "@/components/Product";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="flex flex-col gap-0">
      <Hero />
      <About />
      <Services />
      <Product />
      <Contact />
    </div>
  );
}
