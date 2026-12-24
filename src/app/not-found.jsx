import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <h1 className="text-3xl font-extrabold sm:text-4xl">Page not found</h1>
      <p className="mt-5">
        That page doesn&apos;t exist. <Link href="/">Go to the homepage</Link>.
      </p>
    </>
  );
}
