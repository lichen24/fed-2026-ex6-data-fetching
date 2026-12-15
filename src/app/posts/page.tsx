import Link from "next/link";
import { Suspense } from "react";
import { getAllPosts, getFilteredPosts } from "@/data/queries";

type SearchParams = Promise<{
	criteria?: string | string[];
}>;

export default function Posts({
	searchParams,
}: {
	searchParams: SearchParams;
}) {
	return (
		<main>
			<Suspense fallback={<p>Loading posts...</p>}>
				<FilteredPosts searchParams={searchParams} />
			</Suspense>
		</main>
	);
}

async function FilteredPosts({ searchParams }: { searchParams: SearchParams }) {
	const criteria = (await searchParams).criteria;
	if (Array.isArray(criteria)) {
		return (
			<>
				<h2>Invalid search</h2>
				<p>Please provide only one search criterion.</p>
			</>
		);
	}

	const normalizedCriteria = criteria?.trim();
	const resolvedPosts = normalizedCriteria
		? await getFilteredPosts(normalizedCriteria)
		: await getAllPosts();
	const resolvedHeading = normalizedCriteria
		? `Posts for ${normalizedCriteria}`
		: "Posts";
    
	return (
		<>
			<h2>{resolvedHeading}</h2>
			<ul>
				{resolvedPosts.map((post) => (
					<li key={post.id}>
						<Link href={`/posts/${post.id}`}>{post.title}</Link>
						<p>{post.description}</p>
					</li>
				))}
			</ul>
		</>
	);
}
