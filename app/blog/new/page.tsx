"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function NewPostPage() {
  const router = useRouter();
  const [form, setForm] = useState<any>({
    slug: "",
    title: "",
    excerpt: "",
    content: "",
    date: "",
    tags: "",
  });

  async function submit() {
    await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        tags: form.tags.split(","),
      }),
    });
    router.push("/blog");
  }

  return (
    <section className="container">
      <h1>New Post</h1>
      {["slug","title","excerpt","content","date","tags"].map((f) => (
        <input
          key={f}
          placeholder={f}
          onChange={(e) => setForm({ ...form, [f]: e.target.value })}
        />
      ))}
      <button onClick={submit} className="btn">Save</button>
    </section>
  );
}