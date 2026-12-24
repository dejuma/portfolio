import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <p className="label">404</p>
      <h1 className="mt-3 text-3xl font-semibold">Page not found</h1>
      <p className="mt-5">
        That page doesn&apos;t exist. <Link href="/">Go to the homepage</Link>.
      </p>
    </>
  );
}
