"use client";

import { useRouter } from "next/navigation";

export default function DeleteButton({ slug }: { slug: string }) {
  const router = useRouter();

  async function handleDelete() {
    if (!confirm("ลบโพสต์นี้ใช่ไหม?")) return;

    const res = await fetch(`/api/posts/${slug}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      alert("ลบไม่สำเร็จ");
      return;
    }

    // 🔥 กลับหน้า list
    router.push("/blog");
    router.refresh();
  }

  return (
    <button className="btn danger" onClick={handleDelete}>
      🗑 ลบ
    </button>
  );
}
