export default function Product() {
  return (
    <section id="product" className="py-24 bg-background relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 w-1/2 h-full bg-primary/5 -skew-x-12 -z-10" />
      
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 order-2 lg:order-1">
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-muted">
              {/* Product Placeholder / Demo */}
              <div className="absolute inset-0 bg-gradient-to-br from-muted to-background flex items-center justify-center">
                 <span className="text-muted-foreground font-mono">Product Demo UI</span>
              </div>
              
              {/* Overlay Elements for visual interest */}
              <div className="absolute top-4 left-4 right-4 h-8 bg-white/5 rounded-full backdrop-blur-md" />
              <div className="absolute top-16 left-4 right-32 bottom-4 bg-white/5 rounded-xl backdrop-blur-md" />
              <div className="absolute top-16 right-4 bottom-4 w-24 bg-white/5 rounded-xl backdrop-blur-md" />
            </div>
          </div>
          
          <div className="flex-1 order-1 lg:order-2">
            <div className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-semibold mb-6">
              Featured Product
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              VelHade <span className="text-secondary">Nexus</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Experience the future of workflow automation. VelHade Nexus integrates seamlessly with your existing tools to provide real-time insights and automated efficiency.
            </p>
            
            <ul className="space-y-4 mb-8">
              {[
                "Real-time Analytics Dashboard",
                "AI-Driven Insights",
                "Seamless Integration API",
                "Enterprise-Grade Security",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-foreground">
                  <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 text-sm">
                    ✓
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            
            <button className="px-8 py-4 bg-white text-background hover:bg-white/90 rounded-full font-bold transition-all shadow-lg shadow-white/10">
              Get Early Access
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
