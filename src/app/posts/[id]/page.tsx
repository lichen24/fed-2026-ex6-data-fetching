import { notFound } from "next/navigation";
import { getAllPosts, getPost } from "@/data/queries";

export async function generateStaticParams() {
    const posts = await getAllPosts();
    return posts.map((post) => ({
        id: String(post.id),
    }));
}

export default async function Post({ params }: { params: Promise<{ id: string }> }) {
    const id = Number((await params).id);
    if (!Number.isInteger(id)) {
        notFound();
    }
    const post = await getPost(id);
    if (!post) {
        notFound();
    }

    return <main>
        <h2>{post.title}</h2>
        <p>{post.description}</p>
    </main>;
}