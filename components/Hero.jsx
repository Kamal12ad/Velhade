import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="/hero-bg.png"
          alt="VelHade Background"
          fill
          className="object-cover opacity-40"
          priority
        />
      </div>
      {/* Background Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-transparent to-background -z-10" />

      
      <div className="container mx-auto px-6 text-center z-10">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">VelHade</span>
        </h1>
        <p className="text-lg md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto">
          We build the future with cutting-edge technology and innovative solutions. 
          Join us on a journey to redefine excellence.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="#product" className="px-8 py-4 bg-primary hover:bg-primary/90 text-white rounded-full font-semibold transition-all shadow-lg shadow-primary/25">
            Explore Product
          </Link>
          <Link href="#contact" className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm rounded-full font-semibold transition-all border border-white/10">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
