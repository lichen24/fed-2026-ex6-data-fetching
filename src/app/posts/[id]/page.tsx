import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Loading } from "@/components/Loading";
import { PostDetail } from "@/components/PostDetail";
import { getAllPosts } from "@/data/queries";

type Params = Promise<{ id: string }>;

export async function generateStaticParams() {
	const posts = await getAllPosts();
	return posts.map((post) => ({ id: String(post.id) }));
}

export default function Post({ params }: { params: Params }) {
	return (
		<main>
			<Suspense fallback={<Loading />}>
				<PostContent params={params} />
			</Suspense>
		</main>
	);
}

async function PostContent({ params }: { params: Params }) {
	const id = Number((await params).id);
	if (!Number.isInteger(id)) {
		notFound();
	}
	return (
		<ErrorBoundary>
			<PostDetail id={id} />
		</ErrorBoundary>
	);
}
