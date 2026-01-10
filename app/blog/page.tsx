import Link from "next/link";
import DeleteButton from "@/app/components/DeleteButton"; // ✅ เพิ่มบรรทัดนี้

type Post = {
  slug: string;
  title: string;
  content: string;
  date: string;
  tags?: string[];
};

export default async function BlogPage() {
  let posts: Post[] = [];

  try {
    const res = await fetch("http://localhost:3000/api/posts", {
      cache: "no-store",
    });

    if (!res.ok) throw new Error("Fetch failed");

    posts = await res.json();
  } catch {
    return (
      <section className="container">
        <h1>Blog</h1>
        <p>โหลดข้อมูลไม่สำเร็จ</p>
      </section>
    );
  }

  return (
    <section className="container">
      <div
        className="row"
        style={{ justifyContent: "space-between", alignItems: "center" }}
      >
        <h1>Blog</h1>
        <Link href="/blog/new" className="btn">
          + New
        </Link>
      </div>

      {posts.length === 0 ? (
        <p style={{ marginTop: 24 }}>ยังไม่มีบทความ</p>
      ) : (
        <div className="grid">
          {posts.map((p) => (
            <article key={p.slug} className="card">
              <h3>{p.title}</h3>

              <p style={{ color: "#9ca3af" }}>
                <small>{p.date}</small>
              </p>

              {p.tags && p.tags.length > 0 && (
                <div className="row" style={{ marginBottom: 10 }}>
                  {p.tags.map((tag) => (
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

              {/* 🔽 เพิ่มปุ่มตรงนี้ (ไม่แก้ของเดิม) */}
              <div className="row" style={{ gap: 8 }}>
                <Link href={`/blog/${p.slug}`} className="btn">
                  Read →
                </Link>

                <Link href={`/blog/edit/${p.slug}`} className="btn outline">
                  Edit
                </Link>

                <DeleteButton slug={p.slug} />
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
