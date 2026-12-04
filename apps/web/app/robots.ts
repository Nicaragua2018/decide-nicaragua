import type { MetadataRoute } from 'next';

/**
 * La parte pública (portada, «Cómo funciona», «Quiénes nos representan») se ofrece a los
 * buscadores. La API, el inicio de sesión y las invitaciones quedan fuera.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/explore', '/representantes', '/portada/'],
      disallow: ['/api/', '/login', '/invite'],
    },
  };
}
