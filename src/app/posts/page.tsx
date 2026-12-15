import { Suspense } from "react";
import Link from "next/link";
import { posts } from "@/data/posts";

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

async function FilteredPosts({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const criteria = (await searchParams).criteria;
  if (Array.isArray(criteria)) {
    return (
      <>
        <h2>Invalid search</h2>
        <p>Please provide only one search criterion.</p>
      </>
    );
  }

  const normalizedCriteria =
    criteria?.trim().toLowerCase();
  const resolvedPosts =
    normalizedCriteria
      ? posts.filter((post) =>
          post.title.toLowerCase().includes(normalizedCriteria),
        )
      : posts;
  const resolvedHeading =
    normalizedCriteria
      ? `Posts for ${criteria || ""}`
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