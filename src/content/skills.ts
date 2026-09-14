import type { Skill } from "@/types";

/**
 * Self-reported capabilities — sourced from the GitHub profile and
 * verified against actual project work.
 *
 * The Blueprint design uses grouped chips (names only), not meter bars.
 */
export const skills: Skill[] = [
  // Languages & fundamentals
  { name: "Java", group: "language", note: "2+ years building production backends" },
  { name: "Python", group: "language" },
  { name: "JavaScript", group: "language" },
  { name: "SQL", group: "language" },
  { name: "C", group: "language" },
  { name: "C++", group: "language" },
  // Web & frontend
  { name: "React", group: "frontend" },
  { name: "Angular", group: "frontend" },
  { name: "HTML", group: "frontend" },
  { name: "CSS", group: "frontend" },
  { name: "Bootstrap", group: "frontend" },
  // Backend & frameworks
  { name: "Spring Boot", group: "backend", note: "Microservices & REST APIs" },
  { name: "Hibernate / JPA", group: "backend", note: "ORM & data access layer" },
  { name: "Microservices", group: "backend", note: "Service decomposition & inter-service communication" },
  { name: "REST APIs", group: "backend", note: "Design, versioning & optimization" },
  { name: "Django", group: "backend" },
  { name: "FastAPI", group: "backend" },
  // Databases
  { name: "PostgreSQL", group: "database" },
  { name: "MySQL", group: "database" },
  { name: "Redis", group: "database", note: "Caching & session management" },
  // Tools & platforms
  { name: "Docker", group: "tool" },
  { name: "Git & GitHub", group: "tool" },
  { name: "Apache Kafka", group: "tool", note: "Event-driven microservices" },
  { name: "Firebase", group: "tool" },
  { name: "Vercel", group: "tool" },
  // AI & agentic tools
  { name: "AI Agents", group: "ai" },
  { name: "n8n", group: "ai" },
  { name: "Power Platform", group: "ai" },
  { name: "Claude Code", group: "ai" },
];
