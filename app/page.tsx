"use client";

import { personalInfo, socialLinks, projects, contactInfo, testimonials } from "@/lib/data";
import { ArrowRight, Star } from "lucide-react";
import Link from "next/link";
import { FadeIn, FadeInLeft, FadeInRight, StaggerContainer, StaggerItem, ScaleIn } from "@/components/Animations";
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20">
      <div className="w-full max-w-3xl mx-auto">
        {/* Hero Section */}
        <FadeIn duration={0.5}>
          <div className="mb-16 sm:mb-20">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
              Hey, I'm <span className="text-primary">{personalInfo.name.split(' ')[0]}</span> Dodiya
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl">
              I build products, not just features. <span className="text-primary font-medium">{personalInfo.title}</span> in Mumbai.
            </p>
          </div>
        </FadeIn>

        {/* Featured Projects */}
        <FadeIn delay={0.1} duration={0.4}>
          <div className="mb-24">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-8">Stuff I've Built</h2>
            <StaggerContainer staggerDelay={0.08}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {featuredProjects.map((project) => (
                  <StaggerItem key={project.id}>
                    <Link
                      href={`/projects/${project.id}`}
                      className="group block overflow-hidden rounded-2xl p-[3px] hover:shadow-2xl transition-all hover:-translate-y-2"
                      style={{
                        background: 'linear-gradient(135deg, hsl(var(--primary) / 0.5), hsl(280, 70%, 50% / 0.4), hsl(var(--primary) / 0.5))'
                      }}
                    >
                      <div className="bg-background rounded-2xl h-full overflow-hidden">
                        {/* Project Image */}
                        <div className="aspect-video w-full relative overflow-hidden">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>

                        {/* Project Content */}
                        <div className="p-6">
                          <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-3">
                            {project.title}
                          </h3>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {project.description}
                          </p>
                        </div>
                      </div>
                    </Link>
                  </StaggerItem>
                ))}
              </div>
            </StaggerContainer>
            <div className="mt-8 text-center">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
              >
                View All Projects
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </FadeIn>

        {/* Testimonials */}
        <FadeIn delay={0.2} duration={0.4}>
          <div className="mb-16">
            <div className="text-start mb-8">
              <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">The Receipts</h2>
            </div>

            <Swiper
              effect={'coverflow'}
              grabCursor={true}
              centeredSlides={true}
              slidesPerView={'auto'}
              coverflowEffect={{
                rotate: 50,
                stretch: 0,
                depth: 100,
                modifier: 1,
              }}
              pagination={true}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              modules={[EffectCoverflow, Pagination, Autoplay]}
              className="testimonials-swiper"
            >
              {testimonials.map((testimonial) => (
                <SwiperSlide key={testimonial.id} className="w-full max-w-md">
                  <div className="p-6 rounded-2xl border border-border/40 bg-gradient-to-br from-card/40 to-card/20 hover:border-primary/50 transition-all hover:shadow-lg h-full">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/30 via-purple-500/20 to-primary/20 flex items-center justify-center text-foreground font-bold text-lg shadow-sm">
                        {testimonial.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="text-base font-bold text-foreground">{testimonial.name}</h3>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{testimonial.company}</p>
                        <div className="flex gap-0.5">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      "{testimonial.content}"
                    </p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </FadeIn>

        {/* Contact Section */}
        <FadeIn delay={0.3} duration={0.4}>
          <div className="py-16 border-t border-border/30">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">Let's Build Something</h2>
              <p className="text-base sm:text-lg text-muted-foreground mb-8 leading-relaxed">
                Got an idea? Let's ship it.
              </p>
              <div className="flex flex-wrap gap-4 justify-center items-center">
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-all hover:shadow-lg hover:scale-105 font-semibold"
                >
                  Get In Touch
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 border-2 border-border rounded-xl hover:border-primary/50 hover:bg-muted/50 transition-all hover:scale-105 font-semibold"
                >
                  GitHub
                </a>
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 border-2 border-border rounded-xl hover:border-primary/50 hover:bg-muted/50 transition-all hover:scale-105 font-semibold"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
