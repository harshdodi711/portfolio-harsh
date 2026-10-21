"use client";

import { useState } from "react";
import type { BlogPost } from "@/lib/types";
import BlogCard from "@/components/BlogCard";
import { FadeIn, StaggerContainer } from "@/components/Animations";
import { PenLine } from "lucide-react";

export default function BlogView({ posts }: { posts: BlogPost[] }) {
  const allTags = Array.from(new Set(posts.flatMap((post) => post.tags))).sort();
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const filteredPosts = selectedTag
    ? posts.filter((post) => post.tags.includes(selectedTag))
    : posts;

  return (
    <div className="">
      <div className="">
        {/* Header */}
        <FadeIn duration={0.5}>
          <div className="mb-16 text-center">
            <div className="inline-flex items-center gap-3 mb-6">
              <PenLine className="w-8 h-8 text-primary" />
              <h1 className="text-5xl sm:text-6xl font-handwriting font-bold text-foreground">
                My Blog
              </h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Thoughts, tutorials, and insights from my journey as a full-stack developer.
            </p>
          </div>
        </FadeIn>

        {/* Tags Filter */}
        <FadeIn delay={0.1} duration={0.4}>
          <div className="mb-12">
            <div className="flex flex-wrap gap-3 justify-center">
              <button
                onClick={() => setSelectedTag(null)}
                className={`text-sm px-4 py-2 rounded-lg font-medium transition-all ${
                  !selectedTag
                    ? "bg-primary text-primary-foreground"
                    : "bg-primary/10 text-primary hover:bg-primary/20"
                }`}
              >
                All ({posts.length})
              </button>
              {allTags.map((tag) => {
                const count = posts.filter((p) => p.tags.includes(tag)).length;
                return (
                  <button
                    key={tag}
                    onClick={() =>
                      setSelectedTag(selectedTag === tag ? null : tag)
                    }
                    className={`text-sm px-4 py-2 rounded-lg font-medium transition-all ${
                      selectedTag === tag
                        ? "bg-primary text-primary-foreground"
                        : "bg-primary/10 text-primary hover:bg-primary/20"
                    }`}
                  >
                    {tag} ({count})
                  </button>
                );
              })}
            </div>
          </div>
        </FadeIn>

        {/* Blog Posts Grid */}
        <FadeIn delay={0.2} duration={0.4}>
          {filteredPosts.length > 0 ? (
            <StaggerContainer staggerDelay={0.08}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredPosts.map((post) => (
                  <BlogCard key={post.slug} post={post} />
                ))}
              </div>
            </StaggerContainer>
          ) : (
            <div className="text-center py-20">
              <p className="text-lg text-muted-foreground">
                No posts found for this tag.
              </p>
            </div>
          )}
        </FadeIn>
      </div>
    </div>
  );
}
