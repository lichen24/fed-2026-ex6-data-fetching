import { Suspense } from "react";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Loading } from "@/components/Loading";
import { NewPost } from "@/components/NewPost";
import { PostList } from "@/components/PostList";

type SearchParams = Promise<{ criteria?: string | string[] }>;

export default function Posts({
	searchParams,
}: {
	searchParams: SearchParams;
}) {
	return (
		<main>
			<Suspense fallback={<Loading />}>
				<PostsContent searchParams={searchParams} />
			</Suspense>
		</main>
	);
}

async function PostsContent({ searchParams }: { searchParams: SearchParams }) {
	const { criteria } = await searchParams;
	if (Array.isArray(criteria)) {
		return (
			<>
				<h2>Invalid search</h2>
				<p>Please provide only one search criterion.</p>
			</>
		);
	}

	const normalizedCriteria = criteria?.trim();
	const resolvedHeading = normalizedCriteria
		? `Posts for ${normalizedCriteria}`
		: "Posts";

	return (
		<>
			<h2>{resolvedHeading}</h2>
			<NewPost />
			<Suspense key={normalizedCriteria} fallback={<Loading />}>
				<ErrorBoundary>
					<PostList criteria={normalizedCriteria} />
				</ErrorBoundary>
			</Suspense>
		</>
	);
}
