export default async function Posts({ params }) {
  console.log(await params);
  const { postID } = await params;
  console.log(postID);

  async function getBlog(slug) {
    const res = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${slug}`
    );
    return res.json();
  }
  const postData = await getBlog(postID);
  return (
    <div>
      <h1>Post ID: {postID}</h1>
      <h2>{postData.title}</h2>
      <p>{postData.body}</p>
    </div>
  );
}
