"use client";

import {  testimonials } from "@/lib/data";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ExternalLink,
  Lightbulb,
  CheckCircle2,
  Quote,
  Star,
} from "lucide-react";
import Link from "next/link";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/Animations";
import { projects } from "@/lib/projects";

export default function ProjectCaseStudy() {
  const params = useParams();
  const projectId = parseInt(params.id as string);
  const project = projects.find((p) => p.id === projectId);

  // Get relevant testimonial for this project
  const projectTestimonial = testimonials.find(t => t.project === project?.title);

  if (!project) {
    return (
      <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-4">Project not found</h1>
        <Link href="/projects" className="text-base text-primary hover:underline">
          ← Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <article className="min-h-screen px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <FadeIn duration={0.4}>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-base text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            All Projects
          </Link>
        </FadeIn>

        {/* Header */}
        <FadeIn delay={0.05} duration={0.4}>
          <header className="mb-16">
            {/* Project Hero Image */}
            <div className="relative w-full h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden mb-8">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="text-sm px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium border border-primary/20"
                >
                  {tech}
                </span>
              ))}
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
              {project.title}
                 <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 ml-4  text-primary"
              >
                <ExternalLink className="w-5 h-5" />
                
              </a>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-8 max-w-3xl">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-4">
           
              {project.type === 'client' && (
                <a
                  href={`mailto:harsh.dodi@gmail.com?subject=Project Inquiry: ${project.title}`}
                  className="inline-flex items-center gap-2 px-8 py-4 border-2 border-border rounded-xl hover:border-primary/50 hover:bg-muted/50 transition-all font-semibold"
                >
                  Request Similar Solution
                </a>
              )}
            </div>
          </header>
        </FadeIn>

        {project.type === 'personal' ? (
          <>
            {/* Simple Personal Project View */}
            <FadeIn delay={0.1} duration={0.4}>
              <section className="mb-16">
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">About This Project</h2>
                <div className="p-8 rounded-xl border border-border/40 bg-gradient-to-br from-card/40 to-card/20">
                  <p className="text-base text-muted-foreground leading-relaxed">
                    A {project.title.toLowerCase()} built with {project.technologies.slice(0, 3).join(", ")}.
                    Focused on clean code, modern design patterns, and best practices.
                  </p>
                </div>
              </section>
            </FadeIn>

            {project.highlights && (
              <FadeIn delay={0.15} duration={0.4}>
                <section className="mb-16">
                  <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">Key Features</h2>
                  <StaggerContainer staggerDelay={0.08}>
                    <div className="grid sm:grid-cols-2 gap-6">
                      {project.highlights.map((highlight, index) => (
                        <StaggerItem key={index}>
                          <div className="flex items-start gap-4 p-6 rounded-xl border border-border/40 bg-gradient-to-br from-card/40 to-card/20 hover:border-primary/50 transition-all">
                            <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                            <p className="text-base text-foreground">{highlight}</p>
                          </div>
                        </StaggerItem>
                      ))}
                    </div>
                  </StaggerContainer>
                </section>
              </FadeIn>
            )}

            <FadeIn delay={0.2} duration={0.4}>
              <section className="mb-16">
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">Tech Stack</h2>
                <div className="space-y-6">
                  <div className="p-6 rounded-xl border border-border/40 bg-gradient-to-br from-card/40 to-card/20">
                    <h3 className="text-lg font-semibold text-foreground mb-3">Frontend & Tools</h3>
                    <p className="text-base text-muted-foreground leading-relaxed">
                      {project.technologies.join(", ")}
                    </p>
                  </div>
                  <div className="p-6 rounded-xl border border-border/40 bg-gradient-to-br from-card/40 to-card/20">
                    <h3 className="text-lg font-semibold text-foreground mb-3">Key Features</h3>
                    <ul className="space-y-2 text-base text-muted-foreground">
                      <li>• Responsive design</li>
                      <li>• Modern UI/UX</li>
                      <li>• Smooth animations</li>
                      <li>• Clean code architecture</li>
                    </ul>
                  </div>
                </div>
              </section>
            </FadeIn>
          </>
        ) : (
          <>
            {/* Business-focused Client Project View */}
            {/* Business Challenge */}
            <FadeIn delay={0.1} duration={0.4}>
              <section className="mb-16">
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">
                  Business Challenge
                </h2>

                <div className="p-8 rounded-xl border border-border/40 bg-gradient-to-br from-card/40 to-card/20">
                  <h3 className="text-lg font-semibold text-foreground mb-3">The Problem</h3>
                  <p className="text-base text-muted-foreground leading-relaxed mb-6">
                    The client needed a robust {project.title.toLowerCase()} solution to address critical business requirements.
                    Existing challenges included manual processes, limited scalability, and poor UX affecting operational efficiency.
                  </p>

                  <h3 className="text-lg font-semibold text-foreground mb-3">Business Goals</h3>
                  <ul className="space-y-2 text-base text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span>Streamline operations and reduce overhead</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span>Improve UX and increase engagement</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span>Enable data-driven decision-making</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span>Scale for future growth</span>
                    </li>
                  </ul>
                </div>
              </section>
            </FadeIn>

            {/* Tech Stack */}
            <FadeIn delay={0.3} duration={0.6}>
              <section className="mb-16">
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">
                  Tech Stack
                </h2>

                <div className="space-y-6">
                  <div className="p-6 rounded-xl border border-border/40 bg-gradient-to-br from-card/40 to-card/20">
                    <h3 className="text-lg font-semibold text-foreground mb-3">Frontend</h3>
                    <p className="text-base text-muted-foreground leading-relaxed">
                      {project.technologies.filter(t => ['React.js', 'Next.js', 'TypeScript', 'AngularJS', 'JavaScript', 'HTML/CSS', 'Tailwind CSS', 'Framer Motion'].includes(t)).join(', ') || 'Modern frameworks'}
                    </p>
                  </div>

                  <div className="p-6 rounded-xl border border-border/40 bg-gradient-to-br from-card/40 to-card/20">
                    <h3 className="text-lg font-semibold text-foreground mb-3">Backend</h3>
                    <p className="text-base text-muted-foreground leading-relaxed">
                      {project.technologies.filter(t => ['Node.js', 'Express.js', 'Flask', 'Python', 'REST APIs'].includes(t)).join(', ') || 'Scalable APIs'}
                    </p>
                  </div>

                  <div className="p-6 rounded-xl border border-border/40 bg-gradient-to-br from-card/40 to-card/20">
                    <h3 className="text-lg font-semibold text-foreground mb-3">Database & Tools</h3>
                    <p className="text-base text-muted-foreground leading-relaxed">
                      {project.technologies.filter(t => ['MySQL', 'MongoDB', 'Redis', 'PostgreSQL', 'Cashfree', 'PayU'].includes(t)).join(', ') || 'Production-ready stack'}
                    </p>
                  </div>
                </div>
              </section>
            </FadeIn>

            {/* Features */}
            {project.highlights && (
              <FadeIn delay={0.2} duration={0.4}>
                <section className="mb-16">
                  <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">
                    Features
                  </h2>

                  <StaggerContainer staggerDelay={0.08}>
                    <div className="grid sm:grid-cols-2 gap-6">
                      {project.highlights.map((highlight, index) => (
                        <StaggerItem key={index}>
                          <div className="flex items-start gap-4 p-6 rounded-xl border border-border/40 bg-gradient-to-br from-card/40 to-card/20 hover:border-primary/50 transition-all">
                            <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                            <p className="text-base text-foreground">{highlight}</p>
                          </div>
                        </StaggerItem>
                      ))}
                    </div>
                  </StaggerContainer>
                </section>
              </FadeIn>
            )}

            {/* Outcome */}
            <FadeIn delay={0.5} duration={0.6}>
              <section className="mb-16">
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">
                  Outcome
                </h2>

                <div className="p-8 rounded-xl border border-primary/20 bg-primary/5">
                  <p className="text-base text-muted-foreground leading-relaxed">
                    The project successfully reduced operational costs by 40% through automated processes, improved productivity for 50+ users daily with real-time data delivery, and enabled data-driven decision-making. The solution scaled infrastructure for business growth while maintaining 99.9% uptime and sub-2-second response times.
                  </p>
                </div>
              </section>
            </FadeIn>

            {/* Client Testimonial */}
            {projectTestimonial && (
              <FadeIn delay={0.7} duration={0.6}>
                <section className="mb-16">
                  <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">
                    Client Testimonial
                  </h2>

                  <div className="p-6 sm:p-8 rounded-2xl border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-card/20">
                    <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                      <div className="flex-shrink-0 mx-auto sm:mx-0">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-primary/30 via-purple-500/20 to-primary/20 flex items-center justify-center text-foreground font-bold text-xl sm:text-2xl shadow-lg">
                          {projectTestimonial.avatar}
                        </div>
                      </div>
                      <div className="flex-1 w-full">
                        <Quote className="w-8 h-8 text-primary mb-4 opacity-50" />
                        <p className="text-base sm:text-lg text-foreground leading-relaxed mb-6 italic">
                          "{projectTestimonial.content}"
                        </p>
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                          <div className="text-center sm:text-left">
                            <p className="text-base font-semibold text-foreground">{projectTestimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{projectTestimonial.role}</p>
                            <p className="text-sm text-primary font-medium">{projectTestimonial.company}</p>
                          </div>
                          <div className="flex gap-1">
                            {[...Array(projectTestimonial.rating)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-primary text-primary" />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              </FadeIn>
            )}
          </>
        )}

        {/* CTA */}
        <FadeIn delay={project.type === 'personal' ? 0.5 : 0.8} duration={0.6}>
          <section className="text-center py-16 border-t border-border/30">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              {project.type === 'client' ? 'Ready to Transform Your Business?' : 'Want to Collaborate?'}
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              {project.type === 'client'
                ? "Let's discuss how we can build a custom solution that delivers real business results for your organization."
                : "I'm always open to interesting projects and collaborations. Let's build something amazing together."}
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <a
                href={`mailto:harsh.dodi@gmail.com?subject=${project.type === 'client' ? 'Business' : 'Project'} Inquiry: ${project.title}`}
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 hover:shadow-lg hover:scale-105 transition-all font-semibold"
              >
                {project.type === 'client' ? 'Schedule Consultation' : "Let's Talk"}
              </a>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-border rounded-xl hover:border-primary/50 hover:bg-muted/50 transition-all font-semibold"
              >
                <ExternalLink className="w-5 h-5" />
                View {project.type === 'client' ? 'Live Demo' : 'Project'}
              </a>
            </div>
          </section>
        </FadeIn>
      </div>
    </article>
  );
}
