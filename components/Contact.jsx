export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-muted/20 border-t border-white/5">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Get in <span className="text-primary">Touch</span>
          </h2>
          <p className="text-muted-foreground">
            Have a question or want to work together? We'd love to hear from you.
          </p>
        </div>

        <div className="bg-background border border-white/5 rounded-2xl p-8 md:p-12 shadow-2xl">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-muted-foreground">Name</label>
                <input 
                  type="text" 
                  id="name"
                  className="w-full px-4 py-3 bg-muted border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground transition-all"
                  placeholder="Enter your name"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-muted-foreground">Email</label>
                <input 
                  type="email" 
                  id="email"
                  className="w-full px-4 py-3 bg-muted border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground transition-all"
                  placeholder="Enter your email"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label htmlFor="subject" className="text-sm font-medium text-muted-foreground">Subject</label>
              <select 
                id="subject"
                className="w-full px-4 py-3 bg-muted border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground transition-all"
              >
                <option>General Inquiry</option>
                <option>Product Support</option>
                <option>Partnership</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-muted-foreground">Message</label>
              <textarea 
                id="message"
                rows="6"
                className="w-full px-4 py-3 bg-muted border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground transition-all resize-none"
                placeholder="Enter your message here..."
              ></textarea>
            </div>
            
            <button className="w-full py-4 bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white rounded-lg font-bold transition-all shadow-lg shadow-primary/25">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
