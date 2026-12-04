import { describe, expect, it } from 'vitest';
import { IDEAS_DE_MESAS, mismoNombre } from './ideasDeMesas';

describe('ideas de mesas', () => {
  it('cumplen los largos del formulario (nombre 5–80, propósito 20–1000)', () => {
    for (const i of IDEAS_DE_MESAS) {
      expect(i.name.length).toBeGreaterThanOrEqual(5);
      expect(i.name.length).toBeLessThanOrEqual(80);
      expect(i.proposito.length).toBeGreaterThanOrEqual(20);
      expect(i.proposito.length).toBeLessThanOrEqual(1000);
    }
  });

  it('reconoce la misma mesa sin importar mayúsculas, tildes ni espacios', () => {
    expect(mismoNombre('La Academia', '  la  ACADÉMIA ')).toBe(true);
    expect(mismoNombre('La Academia', 'Academia')).toBe(false);
  });
});
