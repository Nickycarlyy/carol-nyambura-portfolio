import Layout from "@/components/Layout";

const skillGroups = [
  {
    category: "Backend",
    skills: ["Python", "Django", "REST Principles", "Database Schema Design", "CRUD Operations", "Containerization(Docker)", "Redis", "Celery"],
  },
  {
    category: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    category: "Databases",
    skills: ["PostgreSQL", "Relational Database Design"],
  },
  {
    category: "Tools",
    skills: ["Git", "GitHub", "VS Code", "Supabase", "Terminal (CLI)"],
  },
];

const Skills = () => (
  <Layout>
    <section className="section-container py-16 md:py-24">
      <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-heading">Skills</h1>
      <p className="text-muted-foreground mb-12 max-w-2xl">
        Technical competencies developed through academic study and hands-on project experience.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {skillGroups.map((group) => (
          <div key={group.category} className="rounded-xl border border-border/50 bg-card p-6">
            <h2 className="text-lg font-bold text-foreground mb-4 font-heading">{group.category}</h2>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span key={skill} className="pill-tag">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  </Layout>
);

export default Skills;
