import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="not-published">
      <h1>Page not found</h1>
      <p>The page you&apos;re looking for doesn&apos;t exist.</p>
      <p>
        <Link href="/">← Back to MenuCard</Link>
      </p>
    </main>
  );
}
