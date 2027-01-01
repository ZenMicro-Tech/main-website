import Link from "next/link";
import { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { getAllPosts, formatPostDate } from "@/lib/blog";

export const metadata: Metadata = pageMetadata({
  title: "Blog",
  description:
    "Insights on platform engineering, CI/CD, Kubernetes, and reducing cognitive load for developers.",
  path: "/blog/",
});

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <div className="container mx-auto py-16 md:py-24 max-w-4xl">
      <header className="mb-12">
        <h1 className="page-title mb-4">
          The ZenMicro Blog
        </h1>
        <p className="text-muted text-lg">
          Platform engineering, CI/CD, Kubernetes, and developer experience.
        </p>
      </header>

      {posts.length === 0 ? (
        <p className="text-muted">No posts yet. Check back soon.</p>
      ) : (
        <ul className="flex flex-col gap-6">
          {posts.map((post) => (
            <li
              key={post.slug}
              className="card p-6 hover:border-white/30 transition-colors"
            >
              <Link href={`/blog/${post.slug}`} className="block">
                <p className="text-muted text-sm mb-2">
                  {formatPostDate(post.date)}
                  {post.author ? ` • ${post.author}` : ""}
                </p>
                <h2 className="text-2xl font-semibold text-white mb-2">
                  {post.title}
                </h2>
                {post.excerpt && (
                  <p className="text-muted">{post.excerpt}</p>
                )}
                {post.tags && post.tags.length > 0 && (
                  <div className="flex gap-2 mt-4 flex-wrap">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 rounded border border-line text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
