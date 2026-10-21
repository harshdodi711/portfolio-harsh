import BlogView from "@/modules/blog/BlogView";
import { getPosts } from "@/lib/cms";

export default async function BlogPage() {
  const posts = await getPosts();

  return <BlogView posts={posts} />;
}
