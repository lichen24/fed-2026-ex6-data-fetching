"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { getAllPosts, getFilteredPosts } from "@/data/queries";
import { ErrorAlert } from "./ErrorAlert";
import { Loading } from "./Loading";

export function PostList({ criteria }: { criteria?: string }) {
	const {
		data: resolvedPosts,
		isPending,
		error,
	} = useQuery({
		queryKey: ["posts", criteria],
		queryFn: () => (criteria ? getFilteredPosts(criteria) : getAllPosts()),
	});

	if (isPending) {
		return <Loading />;
	}
	if (error) {
		return <ErrorAlert error={error} />;
	}

	return (
		<ul>
			{resolvedPosts.map((post) => (
				<li key={post.id}>
					<Link href={`/posts/${post.id}`}>{post.title}</Link>
					<p>{post.description}</p>
				</li>
			))}
		</ul>
	);
}
