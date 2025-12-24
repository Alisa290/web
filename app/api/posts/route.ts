import { getPosts, addPost } from "@/app/lib/posts";

export async function GET() {
  return Response.json(getPosts());
}

export async function POST(req: Request) {
  const data = await req.json();

  addPost({
    ...data,
    date: new Date().toISOString().slice(0, 10),
  });

  return Response.json({ ok: true });
}
