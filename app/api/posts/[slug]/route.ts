import {
  getPostBySlug,
  deletePost,
  updatePost,
} from "@/app/lib/posts";

export async function GET(
  req: Request,
  { params }: { params: { slug: string } }
) {
  const post = getPostBySlug(params.slug);
  if (!post) {
    return new Response("Not found", { status: 404 });
  }
  return Response.json(post);
}

export async function PUT(
  req: Request,
  { params }: { params: { slug: string } }
) {
  const data = await req.json();
  updatePost(params.slug, data);
  return Response.json({ ok: true });
}

export async function DELETE(
  req: Request,
  { params }: { params: { slug: string } }
) {
  deletePost(params.slug);
  return Response.json({ ok: true });
}
