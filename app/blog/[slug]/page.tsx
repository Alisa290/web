import Link from "next/link";

type Post = {
  slug: string;
  title: string;
  content: string;
  date: string;
  tags?: string[];
};

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // ✅ ต้อง await params ก่อน
  const { slug } = await params;

  const res = await fetch(
    `http://localhost:3000/api/posts?slug=${encodeURIComponent(slug)}`,
    { cache: "no-store" }
  );

  const post: Post | null = await res.json();

  if (!post) {
    return (
      <section className="container">
        <h1>ไม่พบบทความ</h1>
        <Link href="/blog" className="btn">
          ← Back
        </Link>
      </section>
    );
  }

  return (
    <section className="container">
      <article className="card">
        <h1>{post.title}</h1>

        <p style={{ color: "#9ca3af" }}>{post.date}</p>

        {post.tags && (
          <div className="row" style={{ marginBottom: 12 }}>
            {post.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  fontSize: 12,
                  padding: "4px 10px",
                  borderRadius: 999,
                  background: "rgba(34,211,238,0.15)",
                  color: "#22d3ee",
                }}
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        <p style={{ whiteSpace: "pre-line" }}>
          {post.content}
        </p>

        <Link href="/blog" className="btn">
          ← Back
        </Link>
      </article>
    </section>
  );
}
