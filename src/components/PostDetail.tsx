"use client";

import { useQuery } from "@tanstack/react-query";
import { getPost } from "@/data/queries";
import { ErrorAlert } from "./ErrorAlert";
import { Loading } from "./Loading";

export function PostDetail({ id }: { id: number }) {
  const {
    data: post,
    isPending,
    error,
  } = useQuery({
    queryKey: ["post", id],
    queryFn: async () => (await getPost(id)) ?? null,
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