"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Link } from "next-view-transitions";
import { freelanceServices } from "@/lib/data";
import { Mail } from "lucide-react";

export function Freelance() {
  const { stats, services } = freelanceServices;

  return (
    <section id="freelance" className="py-24 relative geometric-pattern bg-white dark:bg-zinc-950">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-4">Freelance Services</h2>
            <Separator className="w-20 h-1 bg-zinc-900 dark:bg-white mx-auto" />
            <p className="text-zinc-600 dark:text-zinc-400 mt-4 max-w-2xl mx-auto">
              I help businesses build exceptional web experiences. Let's work together to bring your ideas to life.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            <Card className="bg-white dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800 text-center shadow-sm dark:shadow-none">
              <CardContent className="pt-6">
                <div className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-2">{stats.years}</div>
                <div className="text-sm text-zinc-600 dark:text-zinc-400">Years Experience</div>
              </CardContent>
            </Card>
            <Card className="bg-white dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800 text-center shadow-sm dark:shadow-none">
              <CardContent className="pt-6">
                <div className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-2">{stats.projects}</div>
                <div className="text-sm text-zinc-600 dark:text-zinc-400">Projects Completed</div>
              </CardContent>
            </Card>
            <Card className="bg-white dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800 text-center shadow-sm dark:shadow-none">
              <CardContent className="pt-6">
                <div className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-2">{stats.clients}</div>
                <div className="text-sm text-zinc-600 dark:text-zinc-400">Happy Clients</div>
              </CardContent>
            </Card>
            <Card className="bg-white dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800 text-center shadow-sm dark:shadow-none">
              <CardContent className="pt-6">
                <div className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-2">{stats.satisfaction}</div>
                <div className="text-sm text-zinc-600 dark:text-zinc-400">Satisfaction Rate</div>
              </CardContent>
            </Card>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card
                key={index}
                className="bg-white dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all hover:scale-[1.02] group shadow-sm dark:shadow-none"
              >
                <CardHeader>
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl text-zinc-900 dark:text-white group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-zinc-600 dark:text-zinc-400">
                    {service.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <Card className="max-w-2xl mx-auto bg-white dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800 shadow-sm dark:shadow-none">
              <CardContent className="pt-8 pb-8">
                <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">Ready to start a project?</h3>
                <p className="text-zinc-600 dark:text-zinc-400 mb-6">
                  Whether you need a complete web application or help with a specific feature,
                  I'm here to help. Let's discuss your project.
                </p>
                <Link href="/contact">
                  <Button
                    size="lg"
                    className="bg-zinc-900 text-white dark:bg-white dark:text-black hover:bg-zinc-700 dark:hover:bg-zinc-200 rounded-full"
                  >
                    <Mail className="mr-2 h-4 w-4" />
                    Get In Touch
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
