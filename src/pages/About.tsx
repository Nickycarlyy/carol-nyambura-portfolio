import Layout from "@/components/Layout";
import { Download, Calendar } from "lucide-react";

const milestones = [
  { year: "2021", title: "Started BSc Computer Science", desc: "Began formal studies in computer science fundamentals." },
  { year: "2022", title: "First Django Project", desc: "Built Faith Church App backend with CRUD operations and admin dashboard." },
  { year: "2023", title: "Journey Junction", desc: "Developed a full travel booking platform with multi-role authentication and PostgreSQL." },
  { year: "2024", title: "Affiliate Tracking System", desc: "Created a Chrome extension-based affiliate tracking system with commission logic." },
];

const About = () => (
  <Layout>
    <section className="section-container py-16 md:py-24">
      <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8 font-heading">About Me</h1>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
        <div className="md:col-span-3 space-y-6">
          <p className="text-lg text-muted-foreground leading-relaxed">
            I'm a Computer Science student focused on backend systems, relational databases, and structured 
            application design using Django and PostgreSQL.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            My work centres on designing robust database schemas, building RESTful APIs, and creating 
            maintainable server-side architectures. I've applied these skills across multiple projects 
            including <strong className="text-foreground">Journey Junction</strong> (a travel booking platform), the 
            <strong className="text-foreground"> Faith Church App</strong> (a community management backend), and an 
            <strong className="text-foreground"> Affiliate Tracking System</strong> (browser extension with commission logic).
          </p>
          <p className="text-muted-foreground leading-relaxed">
            I thrive at the intersection of clean code and practical problem-solving — turning complex 
            requirements into well-structured systems that scale.
          </p>
          <a href="#" className="btn-cta inline-flex items-center gap-2 mt-4">
            <Download size={18} /> Download Resume
          </a>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2 font-heading">
            <Calendar size={20} className="text-primary" /> Milestones
          </h2>
          <div className="space-y-6 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-px before:bg-border">
            {milestones.map((m) => (
              <div key={m.year} className="pl-8 relative">
                <div className="absolute left-1.5 top-1.5 w-3 h-3 rounded-full bg-primary shadow-[0_0_8px_rgba(6,182,212,0.4)]" />
                <span className="text-xs font-semibold text-primary">{m.year}</span>
                <h3 className="font-semibold text-foreground">{m.title}</h3>
                <p className="text-sm text-muted-foreground">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default About;
