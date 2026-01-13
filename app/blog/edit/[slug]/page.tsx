"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

type Post = {
  slug: string;
  title: string;
  content: string;
  date: string;
  tags?: string[];
};

export default function EditPostPage() {
  const router = useRouter();
  const params = useParams();

  const slug = params.slug as string;
  const originalSlug = params.slug as string; // ✅ ชัดเจนว่าเป็น string

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [date, setDate] = useState("");
  const [tags, setTags] = useState("");

  // 🔹 โหลดข้อมูลเดิม
  useEffect(() => {
    async function loadPost() {
      const res = await fetch(`/api/posts?slug=${slug}`, {
        cache: "no-store",
      });

      const post: Post | null = await res.json();

      if (!post) {
        alert("ไม่พบบทความ");
        router.push("/blog");
        return;
      }

      setTitle(post.title);
      setContent(post.content);
      setDate(post.date);
      setTags(Array.isArray(post.tags) ? post.tags.join(", ") : "");
      setLoading(false);
    }

    loadPost();
  }, [slug, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);

    // ✅ แปลง tags เป็น array ที่ถูกต้อง
    const tagArray = tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    await fetch("/api/posts", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        originalSlug, // slug เดิม
        slug,
        title,
        content,
        date,
        tags: tagArray, // ✅ ส่งเป็น array เท่านั้น
      }),
    });

    router.push(`/blog/${slug}`);
    router.refresh();
  }

  if (loading) {
    return (
      <section className="container">
        <p>กำลังโหลดข้อมูล...</p>
      </section>
    );
  }

  return (
    <section className="container">
      <article className="card form-card">
        <h1>Edit Post</h1>

        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label>Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Content</label>
            <textarea
              rows={6}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Tags (คั่นด้วย ,)</label>
            <input
              value={tags}
              onChange={(e) => setTags(e.target.value)}
            />
          </div>

          <div className="form-actions">
            <button className="btn primary" disabled={saving}>
              {saving ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </article>
    </section>
  );
}
