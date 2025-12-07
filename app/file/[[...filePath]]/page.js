export default async function ({ params }) {
  const { filePath } = await params;

  console.log(await params);
  return <div>{filePath?.join("/")}</div>;
}
