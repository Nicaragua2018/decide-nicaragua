'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { anotarRenovacion, destinoSeguro, reanudarSesion } from '@/lib/sesion';
import { CORREO_CONTACTO, WHATSAPP_URL, WHATSAPP_VISIBLE } from '../portada/contacto';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = destinoSeguro(searchParams.get('next'));

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Si la sesión guardada sigue vigente (dura 30 días), no hace falta la contraseña.
  useEffect(() => {
    let montado = true;
    void reanudarSesion().then((abierta) => {
      if (abierta && montado) window.location.replace(nextPath);
    });
    return () => {
      montado = false;
    };
  }, [nextPath]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    setLoading(true);

    const form = e.currentTarget;
    const email    = (form.elements.namedItem('email') as HTMLInputElement).value;
    const password = (form.elements.namedItem('password') as HTMLInputElement).value;

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        try {
          sessionStorage.removeItem('reactivacionToken');
        } catch {
          // sin almacenamiento: no hay nada que borrar
        }
        anotarRenovacion();
        router.push(nextPath);
        router.refresh();
      } else {
        const data = await res.json() as { message?: string; codigo?: string; reactivacionToken?: string };
        if (res.status === 403 && data.codigo === 'cuenta_suspendida' && data.reactivacionToken) {
          try {
            sessionStorage.setItem('reactivacionToken', data.reactivacionToken);
          } catch {
            // sin almacenamiento: la página de reactivación pedirá volver a entrar
          }
          router.push('/reactivacion');
          return;
        }
        setError(data.message ?? 'Credenciales incorrectas.');
      }
    } catch {
      setError('Error de conexión. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-title">Nicaragua Decide</h1>
        <p className="auth-sub">Inicia sesión con tu cuenta</p>

        {error && <div className="alert alert-error">{error}</div>}

        <form className="form" method="post" onSubmit={handleSubmit}>
          <div className="form-field">
            <label className="form-label" htmlFor="email">Correo electrónico</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="form-input"
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="password">Contraseña</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="form-input"
            />
          </div>

          <button type="submit" className="btn btn-primary w-full" disabled={loading}>
            {loading ? 'Iniciando sesión…' : 'Iniciar sesión'}
          </button>
        </form>

        <div className="auth-invitacion">
          <strong>¿Todavía no tienes cuenta?</strong>
          <p>
            A Nicaragua Decide se entra por invitación: una persona que ya es miembro y te conoce
            te envía un enlace por correo o por WhatsApp, y con ese enlace creas tu cuenta.
          </p>
          <p>
            Si no conoces a ningún miembro, escríbenos a{' '}
            <a href={`mailto:${CORREO_CONTACTO}`}>{CORREO_CONTACTO}</a> o por WhatsApp al{' '}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">{WHATSAPP_VISIBLE}</a>.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
