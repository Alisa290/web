"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function EditPage({ params }: { params: { slug: string } }) {
  const [title, setTitle] = useState("");
  const router = useRouter();

  useEffect(() => {
    fetch(`/api/posts/${params.slug}`)
      .then((r) => r.json())
      .then((p) => setTitle(p.title));
  }, []);

  async function save() {
    await fetch(`/api/posts/${params.slug}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    router.push("/blog");
  }

  return (
    <>
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <button onClick={save}>Save</button>
    </>
  );
}
