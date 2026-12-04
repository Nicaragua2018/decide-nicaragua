/**
 * Ideas de mesas de trabajo para empezar. No crean nada: llenan el formulario de propuesta y cada
 * comunidad decide cuál activar (sumándose hasta el mínimo), a cuál unirse o si crea otra.
 */
export interface IdeaDeMesa {
  name: string;
  proposito: string;
}

export const IDEAS_DE_MESAS: IdeaDeMesa[] = [
  {
    name: 'Red de Creadores de Contenido',
    proposito:
      'Contar nuestra historia juntos: coordinar videos, textos y publicaciones de la diáspora, compartir herramientas y apoyarnos para llegar a más gente.',
  },
  {
    name: 'La Colmena Cooperativa',
    proposito:
      'Organizarnos en cooperativa para emprender, ahorrar y comprar juntos, con reglas claras y decisiones tomadas entre todos.',
  },
  {
    name: 'La Academia',
    proposito:
      'Aprender y enseñar lo que sabemos: cursos, talleres y mentorías entre miembros para crecer en oficios, idiomas y tecnología.',
  },
  {
    name: 'Trabajo Colaborativo',
    proposito:
      'Juntar habilidades para sacar adelante proyectos entre miembros: quién sabe qué, quién necesita qué y cómo repartir el trabajo.',
  },
  {
    name: 'Negocios Digitales',
    proposito:
      'Vender, trabajar y emprender por internet: tiendas en línea, servicios a distancia, cobros y clientes, compartiendo lo que funciona.',
  },
];

/** Compara nombres sin mayúsculas, tildes ni espacios de más. */
export function mismoNombre(a: string, b: string): boolean {
  const n = (s: string) =>
    s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
  return n(a) === n(b);
}
