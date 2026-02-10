import { Link } from "react-router-dom";
import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground text-background py-12 mt-20" role="contentinfo">
    <div className="section-container">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-bold text-lg mb-3">Gikuma Carol Nyambura</h3>
          <p className="text-sm opacity-80">Backend-focused web developer building structured, scalable systems.</p>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Quick Links</h4>
          <nav aria-label="Footer navigation" className="flex flex-col gap-2 text-sm opacity-80">
            <Link to="/" className="hover:opacity-100 transition-opacity">Home</Link>
            <Link to="/about" className="hover:opacity-100 transition-opacity">About</Link>
            <Link to="/projects" className="hover:opacity-100 transition-opacity">Projects</Link>
            <Link to="/skills" className="hover:opacity-100 transition-opacity">Skills</Link>
            <Link to="/contact" className="hover:opacity-100 transition-opacity">Contact</Link>
          </nav>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Connect</h4>
          <div className="flex gap-4">
            <a href="https://github.com/gikumacarol" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Github size={20} className="opacity-80 hover:opacity-100 transition-opacity" />
            </a>
            <a href="https://linkedin.com/in/gikumacarol" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin size={20} className="opacity-80 hover:opacity-100 transition-opacity" />
            </a>
            <a href="mailto:gikumacarol@gmail.com" aria-label="Email">
              <Mail size={20} className="opacity-80 hover:opacity-100 transition-opacity" />
            </a>
          </div>
          <p className="text-sm opacity-60 mt-4">📍 Kenya</p>
        </div>
      </div>

      <div className="border-t border-background/20 mt-8 pt-6 text-center text-sm opacity-60">
        © {new Date().getFullYear()} Gikuma Carol Nyambura. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
