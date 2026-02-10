import { useState, FormEvent } from "react";
import Layout from "@/components/Layout";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Github, Linkedin, Mail, MapPin, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [honeypot, setHoneypot] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot) return; // bot detected

    toast({
      title: "Message sent!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <Layout>
      <section className="section-container py-16 md:py-24">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Get in Touch</h1>
        <p className="text-muted-foreground mb-12 max-w-2xl">
          I'm open to internship opportunities, industrial attachment, and collaboration. Let's connect.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <form onSubmit={handleSubmit} className="space-y-6" aria-label="Contact form">
            {/* Honeypot */}
            <div className="hidden" aria-hidden="true">
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" required placeholder="Your name" maxLength={100} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required placeholder="you@example.com" maxLength={255} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" name="message" required placeholder="Your message..." rows={5} maxLength={1000} />
            </div>

            <button type="submit" className="btn-cta inline-flex items-center gap-2">
              <Send size={16} /> Send Message
            </button>
          </form>

          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-foreground mb-3">Other Ways to Reach Me</h2>
              <a
                href="mailto:gikumacarol@gmail.com"
                className="text-primary hover:underline inline-flex items-center gap-2"
              >
                <Mail size={16} /> gikumacarol@gmail.com
              </a>
            </div>

            <div className="flex gap-4">
              <a href="https://github.com/gikumacarol" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors">
                <Github size={20} />
              </a>
              <a href="https://linkedin.com/in/gikumacarol" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>

            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin size={16} /> Kenya
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
