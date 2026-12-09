'use client';

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en-IN">
      <body style={{ margin: 0, background: '#f4efe6', color: '#1b2d24', fontFamily: 'system-ui, sans-serif', display: 'grid', placeItems: 'center', minHeight: '100vh', padding: '2rem' }}>
        <div style={{ maxWidth: '32rem', textAlign: 'center' }}>
          <h1 style={{ fontFamily: 'Georgia, serif', fontWeight: 500, fontSize: '2rem', marginBottom: '0.75rem' }}>Something went wrong</h1>
          <p style={{ color: '#48544b', lineHeight: 1.6, marginBottom: '1.5rem' }}>
            We could not load this page right now. Please try refreshing in a moment.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{ background: '#1b2d24', color: '#f4efe6', border: 0, borderRadius: '999px', padding: '0.8rem 1.6rem', fontSize: '0.95rem', cursor: 'pointer' }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
