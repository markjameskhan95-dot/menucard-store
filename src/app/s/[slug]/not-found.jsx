import Link from 'next/link';

export default function StoreNotFound() {
  return (
    <main className="not-published">
      <h1>Store not found</h1>
      <p>The store you&apos;re looking for doesn&apos;t exist or isn&apos;t published yet.</p>
      <p>
        <Link href="/">← Back to MenuCard</Link>
      </p>
    </main>
  );
}
