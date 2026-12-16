import { getPost } from "@/data/queries";

export async function GET(
  _: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const id = Number((await params).id);
  const post = Number.isInteger(id) ? await getPost(id) : undefined;
  if (!post) {
    return Response.json({ message: "Post not found" }, { status: 404 });
  }
  return Response.json(post);
}