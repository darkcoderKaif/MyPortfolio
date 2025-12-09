import GlitchText from "@/components/ui/GlitchText";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen pt-24 pb-20 container mx-auto px-6 flex flex-col justify-center">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent font-ui tracking-widest uppercase mb-2" aria-label="Section label">Get In Touch</p>
          <GlitchText text="LET'S CONNECT" as="h1" className="text-5xl md:text-7xl font-display font-black mb-8" />
          
          <p className="text-xl text-muted-foreground mb-12 max-w-lg">
            Have a project in mind or just want to say hi? I'm always open to discussing new opportunities and ideas.
          </p>

          <div className="space-y-8">
            <ContactItem icon={<Mail />} label="Email" value="kaif103030@gmail.com" />
            <ContactItem icon={<Phone />} label="Phone" value="+91 6203030239" />
            <ContactItem icon={<MapPin />} label="Location" value="Patna, India" />
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-card/30 backdrop-blur-md border border-border p-8 md:p-10 rounded-xl"
        >
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()} aria-label="Contact form">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="contact-name" className="text-sm font-ui text-muted-foreground uppercase tracking-wider">Name</label>
                <Input 
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="John Doe" 
                  className="bg-background/50 border-white/10 focus:border-primary h-12"
                  aria-required="true"
                  aria-label="Your name"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-email" className="text-sm font-ui text-muted-foreground uppercase tracking-wider">Email</label>
                <Input 
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="john@example.com" 
                  className="bg-background/50 border-white/10 focus:border-primary h-12"
                  aria-required="true"
                  aria-label="Your email address"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label htmlFor="contact-subject" className="text-sm font-ui text-muted-foreground uppercase tracking-wider">Subject</label>
              <Input 
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Project Inquiry" 
                className="bg-background/50 border-white/10 focus:border-primary h-12"
                aria-label="Message subject"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="contact-message" className="text-sm font-ui text-muted-foreground uppercase tracking-wider">Message</label>
              <Textarea 
                id="contact-message"
                name="message"
                placeholder="Tell me about your project..." 
                className="bg-background/50 border-white/10 focus:border-primary min-h-[150px]"
                aria-required="true"
                aria-label="Your message"
              />
            </div>

            <Button 
              type="submit" 
              size="lg" 
              className="w-full bg-primary hover:bg-primary/80 text-white h-14 font-ui text-lg tracking-wide uppercase"
              aria-label="Submit contact form"
            >
              <Send className="mr-2 h-5 w-5" aria-hidden="true" /> Send Message
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

function ContactItem({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <address className="flex items-center space-x-4 group cursor-pointer not-italic">
      <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300" aria-hidden="true">
        {icon}
      </div>
      <div>
        <p className="text-sm text-muted-foreground font-ui uppercase tracking-wider">{label}</p>
        <p className="text-xl font-medium text-white group-hover:text-primary transition-colors" aria-label={`${label}: ${value}`}>{value}</p>
      </div>
    </address>
  );
}
