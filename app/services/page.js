import Link from "next/link";

export default function Services() {
  return (
    <>
      <p>
        We offer a variety of services to cater to your needs. Explore our app
        development and web development services below.
      </p>
      <h1>All Services</h1>
      <p>
        <Link href="/app-development">App Development</Link>
      </p>
      <p>
        <Link href="/web-development">Web Development</Link>
      </p>
      <p>
        <Link href="/">Home</Link>
      </p>
    </>
  );
}
