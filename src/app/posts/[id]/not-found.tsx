import Link from "next/link";

export default function PostNotFound() {
  return (
    <main>
      <h2>Post not found</h2>
      <p>The requested post does not exist.</p>
      <Link href="/posts">Back to posts</Link>
    </main>
  );
}
