import Link from "next/link";
import { notFound } from "next/navigation";

export default async function BlogDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const res = await fetch(
    `http://localhost:3000/api/posts/${params.slug}`,
    { cache: "no-store" }
  );

  if (!res.ok) return notFound();

  const post = await res.json();

  return (
    <section>
      <Link href="/blog">← Back</Link>

      <h1>{post.title}</h1>
      <small>{post.date}</small>

      <pre style={{ whiteSpace: "pre-wrap" }}>
        {post.content}
      </pre>
    </section>
  );
}
