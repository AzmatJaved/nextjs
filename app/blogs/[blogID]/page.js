export default async function page({ params }) {
  console.log(await params);
  const { blogID } = await params;
  console.log(blogID);
  return <div>Blog {blogID} </div>;
}
