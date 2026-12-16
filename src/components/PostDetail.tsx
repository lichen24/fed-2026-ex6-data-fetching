"use client";

import { useQuery } from "@tanstack/react-query";
import { postSchema } from "@/data/schema";
import { ErrorAlert } from "./ErrorAlert";
import { Loading } from "./Loading";

export function PostDetail({ id }: { id: number }) {
	const {
		data: post,
		isPending,
		error,
	} = useQuery({
		queryKey: ["post", id],
		queryFn: async () => {
			const response = await fetch(`/api/posts/${id}`);
			if (response.status === 404) {
				return null;
			}
			if (!response.ok) {
				throw new Error("Problem fetching data");
			}
			return postSchema.parse(await response.json());
		},
	});

	if (isPending) {
		return <Loading />;
	}
	if (error) {
		return <ErrorAlert error={error} />;
	}
	if (!post) {
		return <p>Post not found</p>;
	}

	return (
		<>
			<h2>{post.title}</h2>
			<p>{post.description}</p>
		</>
	);
}
