import { useEffect } from 'react';
import type { Lang } from '../data/portfolioData';

interface NotFoundProps {
  lang: Lang;
  onReturn: () => void;
}

export function NotFound({ lang, onReturn }: NotFoundProps) {
  useEffect(() => {
    const timer = setTimeout(onReturn, 2500);
    return () => clearTimeout(timer);
  }, [onReturn]);

  return (
    <main
      className="container"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        className="exp-card"
        style={{
          maxWidth: '460px',
          width: '100%',
          textAlign: 'center',
          padding: '2.5rem 2rem',
        }}
      >
        <div
          style={{
            fontSize: '4rem',
            fontWeight: 800,
            color: 'var(--accent)',
            lineHeight: 1,
            marginBottom: '0.75rem',
          }}
        >
          404
        </div>
        <h1 style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>
          {lang === 'es' ? 'Página no encontrada' : 'Page not found'}
        </h1>
        <p style={{ color: 'var(--muted)', marginBottom: '1.75rem', fontSize: '0.95rem' }}>
          {lang === 'es'
            ? 'Esta ruta no existe. Te estoy redirigiendo al inicio...'
            : 'This route does not exist. Redirecting you back home...'}
        </p>
        <button type="button" className="btn btn-primary" onClick={onReturn}>
          {lang === 'es' ? 'Volver al inicio' : 'Back to home'}
        </button>
      </div>
    </main>
  );
}
