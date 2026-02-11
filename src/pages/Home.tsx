import { Link } from "react-router-dom";
import { ArrowRight, Download } from "lucide-react";
import profileImage from "@/assets/profile.jpeg";
import Layout from "@/components/Layout";

const Home = () => (
  <Layout>
    <section className="section-container py-16 md:py-24 relative" aria-label="Hero">
      {/* Subtle radial gradient background */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,hsl(160_84%_39%/0.12),transparent)]" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1 animate-fade-in">
          <h1 className="text-3xl md:text-5xl font-bold text-foreground leading-tight mb-6 font-heading">
            Backend-Focused Developer{" "}
            <span className="text-primary">Engineering Scalable Systems</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-lg">
            Computer Science student building structured Django and PostgreSQL applications.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/projects" className="btn-cta inline-flex items-center gap-2">
              View Projects <ArrowRight size={18} />
            </Link>
            <a href="#" className="btn-outline-cta inline-flex items-center gap-2">
              Download Resume <Download size={18} />
            </a>
          </div>
        </div>

        <div className="order-1 md:order-2 flex justify-center animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden ring-4 ring-accent/40 shadow-[0_0_40px_rgba(16,185,129,0.2)] animate-glow-pulse">
            <img
              src={profileImage}
              alt="Portrait of Gikuma Carol Nyambura"
              className="w-full h-full object-cover object-top"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>

    {/* Quick highlights */}
    <section className="bg-card py-16" aria-label="Highlights">
      <div className="section-container grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
        {[
          { stat: "3+", label: "Projects Built" },
          { stat: "Django", label: "Primary Framework" },
          { stat: "PostgreSQL", label: "Database Expertise" },
        ].map((item) => (
          <div key={item.label} className="p-6 rounded-xl border border-border/50 bg-background/50">
            <p className="text-3xl font-bold text-primary mb-2 font-heading">{item.stat}</p>
            <p className="text-muted-foreground">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  </Layout>
);

export default Home;
