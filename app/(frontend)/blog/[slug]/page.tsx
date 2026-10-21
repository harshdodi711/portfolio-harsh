import { notFound } from "next/navigation";
import { getPostBySlug, getPosts, getProfile } from "@/lib/cms";
import { FadeIn } from "@/components/Animations";
import { Calendar, Clock, ArrowLeft, Tag } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const [post, profile] = await Promise.all([
    getPostBySlug(resolvedParams.slug),
    getProfile(),
  ]);

  if (!post) {
    return { title: "Post Not Found" };
  }

  return {
    title: `${post.title} | ${profile.name}`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const resolvedParams = await params;
  const post = await getPostBySlug(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="min-h-screen px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <FadeIn duration={0.4}>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-primary hover:underline mb-8 font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
        </FadeIn>

        {/* Header */}
        <FadeIn delay={0.1} duration={0.5}>
          <div className="mb-10">
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 bg-primary/10 text-primary rounded-lg font-medium"
                >
                  <Tag className="w-3 h-3" />
                  {tag}
                </span>
              ))}
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl font-heading font-bold text-foreground mb-6 leading-tight">
              {post.title}
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {new Date(post.date).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </span>
            </div>
          </div>
        </FadeIn>

        {/* Featured Image */}
        {post.image && (
          <FadeIn delay={0.2} duration={0.5}>
            <div className="rounded-2xl overflow-hidden mb-12">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-64 sm:h-80 lg:h-96 object-cover"
              />
            </div>
          </FadeIn>
        )}

        {/* Content */}
        <FadeIn delay={0.3} duration={0.5}>
          <div className="prose prose-lg dark:prose-invert max-w-none">
            {renderContent(post.content)}
          </div>
        </FadeIn>

        {/* Bottom Tags */}
        <FadeIn delay={0.4} duration={0.4}>
          <div className="mt-16 pt-8 border-t border-border/30">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-sm px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </article>
  );
}

function renderContent(content: string) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let inCodeBlock = false;
  let codeContent: string[] = [];
  let codeLanguage = "";
  let codeStartIndex = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.startsWith("```")) {
      if (!inCodeBlock) {
        inCodeBlock = true;
        codeLanguage = line.replace("```", "").trim();
        codeStartIndex = i;
        codeContent = [];
      } else {
        inCodeBlock = false;
        elements.push(
          <pre
            key={`code-${codeStartIndex}`}
            className="bg-muted/50 p-4 rounded-xl overflow-x-auto my-6 border border-border/30"
          >
            {codeLanguage && (
              <div className="text-xs text-muted-foreground mb-2 font-mono">
                {codeLanguage}
              </div>
            )}
            <code className="text-sm font-mono">{codeContent.join("\n")}</code>
          </pre>
        );
        codeContent = [];
        codeLanguage = "";
      }
      continue;
    }

    if (inCodeBlock) {
      codeContent.push(line);
      continue;
    }

    // Headers
    if (line.startsWith("## ")) {
      elements.push(
        <h2
          key={i}
          className="text-2xl sm:text-3xl font-heading font-bold text-foreground mt-10 mb-4"
        >
          {line.replace("## ", "")}
        </h2>
      );
      continue;
    }

    if (line.startsWith("### ")) {
      elements.push(
        <h3
          key={i}
          className="text-xl sm:text-2xl font-heading font-semibold text-foreground mt-8 mb-3"
        >
          {line.replace("### ", "")}
        </h3>
      );
      continue;
    }

    // Bold text standalone
    if (line.startsWith("**") && line.endsWith("**") && !line.includes("\n")) {
      elements.push(
        <p key={i} className="text-lg font-semibold text-foreground my-4">
          {line.replace(/\*\*/g, "")}
        </p>
      );
      continue;
    }

    // Bold list items
    if (line.startsWith("- **")) {
      const content = line.replace("- **", "");
      const parts = content.split("**: ");
      if (parts.length === 2) {
        elements.push(
          <li key={i} className="ml-6 mb-2 text-muted-foreground">
            <strong className="text-foreground">{parts[0]}:</strong> {parts[1]}
          </li>
        );
      } else {
        elements.push(
          <li key={i} className="ml-6 mb-2 text-muted-foreground">
            {content.replace(/\*\*/g, "")}
          </li>
        );
      }
      continue;
    }

    // Regular list items
    if (line.startsWith("- ")) {
      elements.push(
        <li key={i} className="ml-6 mb-2 text-muted-foreground">
          {renderInlineFormatting(line.replace("- ", ""))}
        </li>
      );
      continue;
    }

    // Numbered list items
    const numberedMatch = line.match(/^(\d+)\.\s(.*)/);
    if (numberedMatch) {
      elements.push(
        <li key={i} className="ml-6 mb-2 text-muted-foreground list-decimal">
          {renderInlineFormatting(numberedMatch[2])}
        </li>
      );
      continue;
    }

    // Table rows
    if (line.includes("|") && !line.includes("---")) {
      const cells = line.split("|").filter((cell) => cell.trim());
      if (cells.length > 0) {
        elements.push(
          <div
            key={i}
            className="grid gap-4 p-3 border border-border/30 text-sm text-muted-foreground"
            style={{ gridTemplateColumns: `repeat(${cells.length}, 1fr)` }}
          >
            {cells.map((cell, cellIndex) => (
              <div key={cellIndex}>{cell.trim()}</div>
            ))}
          </div>
        );
      }
      continue;
    }

    // Skip table separator rows
    if (line.includes("|") && line.includes("---")) {
      continue;
    }

    // Regular paragraphs
    if (line.trim()) {
      elements.push(
        <p
          key={i}
          className="text-base text-muted-foreground leading-relaxed mb-4"
        >
          {renderInlineFormatting(line)}
        </p>
      );
    }
  }

  return elements;
}

function renderInlineFormatting(text: string): React.ReactNode {
  // Split by markdown patterns and create elements
  const parts: React.ReactNode[] = [];
  let remaining = text;
  let keyIndex = 0;

  while (remaining.length > 0) {
    const boldMatch = remaining.match(/\*\*(.*?)\*\*/);
    const italicMatch = remaining.match(/\*(.*?)\*/);

    let matchIndex = remaining.length;
    let matchType: "bold" | "italic" | null = null;
    let matchLength = 0;
    let matchContent = "";

    if (boldMatch && boldMatch.index !== undefined) {
      if (boldMatch.index < matchIndex) {
        matchIndex = boldMatch.index;
        matchType = "bold";
        matchLength = boldMatch[0].length;
        matchContent = boldMatch[1];
      }
    }

    if (italicMatch && italicMatch.index !== undefined) {
      if (italicMatch.index < matchIndex) {
        matchIndex = italicMatch.index;
        matchType = "italic";
        matchLength = italicMatch[0].length;
        matchContent = italicMatch[1];
      }
    }

    if (matchIndex > 0) {
      parts.push(remaining.slice(0, matchIndex));
    }

    if (matchType === "bold") {
      parts.push(
        <strong key={keyIndex++} className="text-foreground">
          {matchContent}
        </strong>
      );
    } else if (matchType === "italic") {
      parts.push(
        <em key={keyIndex++}>{matchContent}</em>
      );
    }

    if (matchIndex < remaining.length) {
      remaining = remaining.slice(matchIndex + matchLength);
    } else {
      remaining = "";
    }
  }

  return parts.length > 0 ? parts : text;
}
