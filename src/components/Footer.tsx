import { Link } from "react-router-dom";
import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => (
  <footer className="bg-card border-t border-border/50 py-12 mt-20" role="contentinfo">
    <div className="section-container">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-bold text-lg mb-3 text-foreground font-heading">Gikuma Carol Nyambura</h3>
          <p className="text-sm text-muted-foreground">Backend-focused web developer building structured, scalable systems.</p>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-foreground">Quick Links</h4>
          <nav aria-label="Footer navigation" className="flex flex-col gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <Link to="/about" className="hover:text-primary transition-colors">About</Link>
            <Link to="/projects" className="hover:text-primary transition-colors">Projects</Link>
            <Link to="/skills" className="hover:text-primary transition-colors">Skills</Link>
            <Link to="/contact" className="hover:text-primary transition-colors">Contact</Link>
          </nav>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-foreground">Connect</h4>
          <div className="flex gap-4">
            <a href="https://github.com/gikumacarol" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Github size={20} className="text-muted-foreground hover:text-primary transition-colors" />
            </a>
            <a href="https://linkedin.com/in/gikumacarol" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin size={20} className="text-muted-foreground hover:text-primary transition-colors" />
            </a>
            <a href="mailto:gikumacarol@gmail.com" aria-label="Email">
              <Mail size={20} className="text-muted-foreground hover:text-primary transition-colors" />
            </a>
          </div>
          <p className="text-sm text-muted-foreground mt-4">📍 Kenya</p>
        </div>
      </div>

      <div className="border-t border-border/50 mt-8 pt-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Gikuma Carol Nyambura. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
