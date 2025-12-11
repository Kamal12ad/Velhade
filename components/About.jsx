export default function About() {
  return (
    <section id="who-we-are" className="py-24 bg-background border-t border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Who <span className="text-primary">We Are</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              VelHade is a visionary technology startup committed to bridging the gap between imagination and reality. We are a team of passionate innovators, engineers, and designers working together to build world-class digital solutions.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Our mission is to empower innovative companies by providing the tools and technologies they need to thrive in a digital-first world.
            </p>
          </div>
          <div className="flex-1 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 blur-3xl rounded-full -z-10" />
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl shadow-xl">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 bg-white/5 rounded-xl text-center">
                  <h3 className="text-3xl font-bold text-white mb-2">5+</h3>
                  <p className="text-sm text-muted-foreground">Years Experience</p>
                </div>
                <div className="p-6 bg-white/5 rounded-xl text-center">
                  <h3 className="text-3xl font-bold text-white mb-2">50+</h3>
                  <p className="text-sm text-muted-foreground">Projects Delivered</p>
                </div>
                <div className="p-6 bg-white/5 rounded-xl text-center">
                  <h3 className="text-3xl font-bold text-white mb-2">24/7</h3>
                  <p className="text-sm text-muted-foreground">Support</p>
                </div>
                <div className="p-6 bg-white/5 rounded-xl text-center">
                  <h3 className="text-3xl font-bold text-white mb-2">100%</h3>
                  <p className="text-sm text-muted-foreground">Client Satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
