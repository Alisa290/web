"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

type Post = {
  slug: string;
  title: string;
  content: string;
  date: string;
  tags?: string[];
};

export default function EditPostPage() {
  const { slug } = useParams<{ slug: string }>(); // ✅ ใช้ useParams
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [date, setDate] = useState("");
  const [tags, setTags] = useState("");

  // 🔹 โหลดข้อมูลเดิม
  useEffect(() => {
    async function loadPost() {
      const res = await fetch(`/api/posts?slug=${slug}`);
      const post: Post | null = await res.json();

      if (!post) {
        alert("ไม่พบบทความ");
        router.push("/blog");
        return;
      }

      setTitle(post.title);
      setContent(post.content);
      setDate(post.date);
      setTags(post.tags?.join(", ") || "");
      setLoading(false);
    }

    if (slug) loadPost();
  }, [slug, router]);

  // 🔹 บันทึกการแก้ไข
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);

    const newSlug = title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    await fetch("/api/posts", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        originalSlug: slug,
        slug: newSlug,
        title,
        content,
        date,
        tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
      }),
    });

    router.push(`/blog/${newSlug}`);
    router.refresh();
  }

  if (loading) {
    return <p style={{ padding: 40 }}>กำลังโหลด...</p>;
  }

  return (
    <section className="container">
      <article className="card form-card">
        <h1>Edit Post</h1>

        <form onSubmit={handleSubmit} className="form">
          <label>Title</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} />

          <label>Content</label>
          <textarea
            rows={6}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <label>Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <label>Tags (คั่นด้วย ,)</label>
          <input
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />

          <button className="btn primary" disabled={saving}>
            {saving ? "Saving..." : "Update"}
          </button>
        </form>
      </article>
    </section>
  );
}
