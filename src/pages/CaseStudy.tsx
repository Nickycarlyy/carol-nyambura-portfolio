import { useParams, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";

const caseStudies: Record<string, {
  title: string;
  year: string;
  role: string;
  stack: string[];
  problem: string;
  solution: string;
  architecture: string;
  demoUrl: string;
  repoUrl: string;
}> = {
  "journey-junction": {
    title: "Journey Junction — Travel Booking Platform",
    year: "2023",
    role: "Backend Developer",
    stack: ["Django", "PostgreSQL", "React", "REST API"],
    problem: "Travel agencies needed a centralized system that could handle bookings across multiple roles — administrators, agents, and customers — with data integrity across thousands of concurrent transactions.",
    solution: "Built a Django-based backend with a normalized PostgreSQL schema supporting role-based access control (RBAC). Implemented RESTful endpoints for booking lifecycle management (create, confirm, cancel, modify) and integrated a React frontend for real-time booking status updates.",
    architecture: "The system follows a layered architecture: presentation layer (React SPA), API layer (Django REST Framework with JWT auth), business logic layer (Django services), and data layer (PostgreSQL with foreign keys, indexes, and constraints). Role permissions are enforced at both API and database levels.",
    demoUrl: "#",
    repoUrl: "https://github.com/gikumacarol/journey-junction",
  },
  "faith-church-app": {
    title: "Faith Church App — Community Backend",
    year: "2022",
    role: "Backend Developer",
    stack: ["Django", "PostgreSQL", "Admin Dashboard"],
    problem: "A local church community needed a digital system to manage members, events, and communications, replacing manual spreadsheets and paper records.",
    solution: "Developed a Django backend with full CRUD operations for member management, event scheduling, and notification tracking. Leveraged Django's built-in admin interface, customized with filters and search for non-technical church administrators.",
    architecture: "Monolithic Django application with a PostgreSQL database. Models include Member, Event, Attendance, and Notification with proper foreign key relationships. The admin dashboard uses Django's ModelAdmin with custom list displays, filters, and inline editing for related records.",
    demoUrl: "#",
    repoUrl: "https://github.com/gikumacarol/faith-church-backend",
  },
  "affiliate-tracking": {
    title: "Affiliate Tracking System",
    year: "2024",
    role: "Full-Stack Developer",
    stack: ["JavaScript", "Chrome APIs", "PostgreSQL", "REST"],
    problem: "Online marketers lacked a lightweight, browser-integrated tool to track affiliate link clicks, attribute conversions, and calculate commissions without relying on expensive third-party platforms.",
    solution: "Created a Chrome extension that intercepts and tags affiliate links with unique tracking parameters. A companion backend receives click and conversion events, stores them in PostgreSQL, and computes real-time commission reports accessible via a simple dashboard.",
    architecture: "The Chrome extension uses content scripts and background service workers to detect and tag links. Events are sent to a REST API backend built with Node.js/Express, persisted in PostgreSQL with tables for affiliates, clicks, conversions, and commissions. Commission calculation runs as a scheduled database function.",
    demoUrl: "#",
    repoUrl: "https://github.com/gikumacarol/affiliate-tracker",
  },
};

const CaseStudy = () => {
  const { slug } = useParams<{ slug: string }>();
  const study = slug ? caseStudies[slug] : null;

  if (!study) {
    return (
      <Layout>
        <div className="section-container py-24 text-center">
          <h1 className="text-2xl font-bold mb-4 font-heading">Project not found</h1>
          <Link to="/projects" className="text-primary hover:underline">← Back to Projects</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <article className="section-container py-16 md:py-24">
        <Link to="/projects" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-8">
          <ArrowLeft size={14} /> Back to Projects
        </Link>

        <div className="aspect-video bg-card rounded-xl mb-8 flex items-center justify-center border border-border/50">
          <span className="text-muted-foreground">Project Hero Image</span>
        </div>

        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="text-sm font-semibold text-primary">{study.year}</span>
          <span className="text-sm text-muted-foreground">•</span>
          <span className="text-sm text-muted-foreground">{study.role}</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-6 font-heading">{study.title}</h1>

        <div className="flex flex-wrap gap-2 mb-10">
          {study.stack.map((tech) => (
            <span key={tech} className="pill-tag">{tech}</span>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="bg-card rounded-xl p-6 border border-border/50">
            <h2 className="text-xl font-bold text-foreground mb-3 font-heading">Problem</h2>
            <p className="text-muted-foreground leading-relaxed">{study.problem}</p>
          </div>
          <div className="bg-card rounded-xl p-6 border border-border/50">
            <h2 className="text-xl font-bold text-foreground mb-3 font-heading">Solution</h2>
            <p className="text-muted-foreground leading-relaxed">{study.solution}</p>
          </div>
          <div className="bg-card rounded-xl p-6 border border-border/50">
            <h2 className="text-xl font-bold text-foreground mb-3 font-heading">Architecture</h2>
            <p className="text-muted-foreground leading-relaxed">{study.architecture}</p>
          </div>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-bold text-foreground mb-4 font-heading">Screenshots</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[1, 2].map((i) => (
              <div key={i} className="aspect-video bg-card rounded-lg flex items-center justify-center border border-border/50">
                <span className="text-sm text-muted-foreground">Screenshot {i}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap gap-4">
          <a href={study.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-cta inline-flex items-center gap-2">
            <ExternalLink size={16} /> Live Demo
          </a>
          <a href={study.repoUrl} target="_blank" rel="noopener noreferrer" className="btn-outline-cta inline-flex items-center gap-2">
            <Github size={16} /> Repository
          </a>
        </div>
      </article>
    </Layout>
  );
};

export default CaseStudy;
