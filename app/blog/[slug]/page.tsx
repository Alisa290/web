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
  params: { slug: string };
}) {
  // ✅ ใช้ absolute URL (อาจารย์ชอบ)
  const res = await fetch(
    `http://localhost:3000/api/posts?slug=${params.slug}`,
    { cache: "no-store" }
  );

  const post: Post | null = await res.json();

  if (!post) {
    return (
      <section className="container">
        <h1>ไม่พบบทความ</h1>
        <Link href="/blog" className="btn">
          ← กลับหน้า Blog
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
          <div className="row">
            {post.tags.map(tag => (
              <span key={tag} className="tag">
                #{tag}
              </span>
            ))}
          </div>
        )}

        <p style={{ whiteSpace: "pre-line" }}>{post.content}</p>

        <Link href="/blog" className="btn">
          ← Back
        </Link>
      </article>
    </section>
  );
}
