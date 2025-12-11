export default function Services() {
  const services = [
    {
      title: "Web Development",
      description: "Building scalable and responsive web applications using modern technologies like Next.js and React.",
      icon: "💻",
    },
    {
      title: "Mobile App Development",
      description: "Creating native and cross-platform mobile experiences that engage users on iOS and Android.",
      icon: "📱",
    },
    {
      title: "UI/UX Design",
      description: "Designing intuitive and beautiful user interfaces that provide seamless user experiences.",
      icon: "🎨",
    },
    {
      title: "Cloud Solutions",
      description: "Leveraging the power of the cloud to build secure, scalable, and cost-effective infrastructure.",
      icon: "☁️",
    },
  ];

  return (
    <section id="services" className="py-24 bg-muted/20 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Our <span className="text-secondary">Services</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We offer a comprehensive suite of digital services to help you achieve your business goals.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group p-8 bg-background border border-white/5 hover:border-primary/50 rounded-2xl transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1"
            >
              <div className="text-4xl mb-6 bg-primary/10 w-16 h-16 flex items-center justify-center rounded-xl group-hover:bg-primary/20 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
