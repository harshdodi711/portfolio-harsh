"use client";

import type { BlogPost } from "@/lib/types";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";
import { FadeIn, StaggerItem } from "@/components/Animations";

interface BlogCardProps {
  post: BlogPost;
  index?: number;
}

export default function BlogCard({ post, index = 0 }: BlogCardProps) {
  return (
    <StaggerItem>
      <Link
        href={`/blog/${post.slug}`}
        className="group block overflow-hidden rounded-2xl p-[3px] hover:shadow-2xl transition-all hover:-translate-y-2"
      >
        <div className="bg-background rounded-2xl h-full overflow-hidden">
          {/* Blog Image */}
          <div className="aspect-video w-full relative overflow-hidden">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              {post.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1 bg-background/90 backdrop-blur-sm text-foreground rounded-lg font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Blog Content */}
          <div className="p-6">
            {/* Meta Info */}
            <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {new Date(post.date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-xl font-heading font-bold text-foreground group-hover:text-primary transition-colors mb-3 leading-snug">
              {post.title}
            </h3>

            {/* Excerpt */}
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              {post.excerpt}
            </p>

            {/* Read More */}
            <div className="flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
              Read Article
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </Link>
    </StaggerItem>
  );
}
