import Link from "next/link";
import type { Post } from "../lib/posts";
import DeleteButton from "@/app/components/DeleteButton";

export default async function BlogPage() {
  const res = await fetch("http://localhost:3000/api/posts", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  const posts = (await res.json()) as Post[];

  return (
    <section className="container">
      <div
        className="row"
        style={{ justifyContent: "space-between", alignItems: "center" }}
      >
        <h1>Blog</h1>
        <Link className="btn" href="/blog/new">
          + New
        </Link>
      </div>

      <div className="grid">
        {posts.map((p) => (
          <article key={p.slug} className="card">
            <h3>{p.title}</h3>

            <p style={{ color: "#666" }}>{p.excerpt}</p>

            <p>
              <small>{p.date}</small>
            </p>

            <div style={{ marginBottom: "0.5rem" }}>
              {p.tags?.map((tag) => (
                <span key={tag}>#{tag} </span>
              ))}
            </div>

            <div style={{ display: "flex", gap: "8px" }}>
              <Link className="btn" href={`/blog/${p.slug}`}>
                Read →
              </Link>

              <Link className="btn" href={`/blog/edit/${p.slug}`}>
                Edit
              </Link>

              <DeleteButton slug={p.slug} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
