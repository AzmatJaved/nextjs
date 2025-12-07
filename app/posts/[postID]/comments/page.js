export default async function comments({ params }) {
  console.log(await params);
  const { postID } = await params;
  return (
    <div>
      <h1>Comments for Post ID: {postID}</h1>
      <p>This page is for the comments</p>
    </div>
  );
}
