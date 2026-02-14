import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { ArrowRight } from "lucide-react";

export interface Project {
  slug: string;
  title: string;
  year: string;
  role: string;
  summary: string;
  stack: string[];
}

export const projects: Project[] = [
    {
    slug: "faith-church-Cross Platform App",
    title: "Faith Church App ",
    year: "2025 - 2026",
    role: "Full Stack Developer",
    summary: "A church community app  with CRUD operations, admin dashboard, and structured data models.",
    stack: ["Django", "PostgreSQL", "Admin Dashboard", "Flutter"],
  },
  {
    slug: "journey-junction",
    title: "Journey Junction",
    year: "2025",
    role: "Backend Developer",
    summary: "A travel booking web application with multi-role authentication, booking management, and relational schema design.",
    stack: ["Django", "PostgreSQL", "React", "REST API"],
  },

{
  slug: "bird-species-site",
  title: "Bird Species Site",
  year: "2024",
  role: "Full-Stack Developer",
  summary: "A full-stack web application showcasing various bird species, with searchable profiles, images, habitats, and behavioral information.",
  stack: ["Django", "React", "PostgreSQL", "REST"],
},

];

const Projects = () => (
  <Layout>
    <section className="section-container py-16 md:py-24">
      <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-heading">Projects</h1>
      <p className="text-muted-foreground mb-12 max-w-2xl">
        Real-world applications demonstrating backend architecture, database design, and system integration.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="group rounded-xl border border-border/50 bg-card overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.1)] hover:border-primary/30"
          >
            <div className="aspect-video bg-muted flex items-center justify-center">
              <span className="text-muted-foreground text-sm">Project Preview</span>
            </div>

            <div className="p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-primary">{project.year}</span>
                <span className="text-xs text-muted-foreground">{project.role}</span>
              </div>
              <h2 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors font-heading">
                {project.title}
              </h2>
              <p className="text-sm text-muted-foreground">{project.summary}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="pill-tag text-xs">{tech}</span>
                ))}
              </div>
              <Link
                to={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline mt-3"
              >
                View Case Study <ArrowRight size={14} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  </Layout>
);

export default Projects;
