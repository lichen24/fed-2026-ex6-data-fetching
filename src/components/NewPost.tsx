"use client";

import {
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { createPost } from "@/data/createPost";

export function NewPost() {
	const queryClient = useQueryClient();
	const { mutate, isPending, isError, isSuccess } = useMutation({
		mutationFn: async ({
			title,
			description,
		}: {
			title: string;
			description: string;
		}) => {
			const result = await createPost(title, description);
			if (!result.ok) {
				throw new Error("Failed to create post");
			}
			return result;
		},
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["posts"] }),
	});

	function handleClick() {
		mutate({ title: "New Post", description: "New Post Description" });
	}

	return (
		<div className="actions">
			<button type="button" onClick={handleClick} disabled={isPending}>
				{isPending ? "Creating..." : "Create New Post"}
			</button>
			{isError && <span role="alert">An unexpected error occurred</span>}
			{isSuccess && (
				<span role="alert" className="success">
					Post successfully created
				</span>
			)}
		</div>
	);
}
