import Link from "next/link";

export default function postsPage() {
  return (
    <div>
      <h1>Posts Page</h1>
      <p>Welcome to the posts page!</p>
      <Link href="/posts/1">Go to Post 1</Link>
      <p>
        <Link href="/posts/2">Go to Post 2</Link>
      </p>
      <p>
        <Link href="/posts/3">Go to Post 3</Link>
      </p>
    </div>
  );
}
