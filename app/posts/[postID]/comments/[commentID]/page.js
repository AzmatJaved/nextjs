export default async function CommentsPage({ params }) {
  const { commentID } = await params;
  console.log(commentID);

  return (
    <>
      <p>Comment ID: {commentID}</p>
    </>
  );
}
