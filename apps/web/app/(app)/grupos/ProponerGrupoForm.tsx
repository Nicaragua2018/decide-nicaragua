'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { proponerGrupo } from '@/lib/actions';
import { useFormConRevision } from '@/components/RevisarAntesDePublicar';
import { IDEAS_DE_MESAS, mismoNombre } from '@/lib/ideasDeMesas';

export interface AmbitoOpcion {
  id: string;
  name: string;
  minimo: number;
  /** Grupos de trabajo vigentes de la comunidad, para no proponer dos veces la misma mesa. */
  grupos: { id: string; name: string }[];
}

export function ProponerGrupoForm({ ambitos }: { ambitos: AmbitoOpcion[] }) {
  const [ambitoId, setAmbitoId] = useState(ambitos[0]?.id ?? '');
  const [name, setName] = useState('');
  const [proposito, setProposito] = useState('');
  const { formRef, formAction, onSubmit, state, ocupado, aviso } = useFormConRevision({
    tipo: 'subgrupo',
    accion: proponerGrupo,
    campos: ['name', 'proposito'],
    campoSugerencia: 'proposito',
    alUsarSugerencia: setProposito,
    alUsarTitulo: setName,
    reiniciar: false,
    alVaciar: () => {
      setName('');
      setProposito('');
    },
  });

  const ambito = ambitos.find((a) => a.id === ambitoId);
  const minimo = ambito?.minimo ?? 5;
  const nombreRef = useRef<HTMLInputElement>(null);

  function usarIdea(idea: { name: string; proposito: string }) {
    setName(idea.name);
    setProposito(idea.proposito);
    nombreRef.current?.focus();
  }

  return (
    <form ref={formRef} action={formAction} onSubmit={onSubmit} className="form card mt-4">
      <p className="card-title">Proponer un grupo de trabajo</p>
      <div className="form-field">
        <p className="form-label">Ideas para empezar</p>
        <p className="text-xs text-muted">
          Elige una idea y la propones en tu comunidad, o escribe la tuya. La mesa se activa si se suman{' '}
          {minimo} personas.
        </p>
        <ul className="ideas-mesas">
          {IDEAS_DE_MESAS.map((idea) => {
            const existe = ambito?.grupos.find((g) => mismoNombre(g.name, idea.name));
            return (
              <li key={idea.name} className="ideas-mesas-item">
                <span className="ideas-mesas-nombre">{idea.name}</span>
                <span className="text-xs text-muted">{idea.proposito}</span>
                {existe ? (
                  <Link href={`/grupos/${existe.id}`} className="btn btn-secondary btn-sm">
                    Ya está propuesta: ver y unirme
                  </Link>
                ) : (
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => usarIdea(idea)}>
                    Usar esta idea
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>
      <div className="form-field">
        <label className="form-label" htmlFor="grupo-ambito">Comunidad</label>
        <select
          id="grupo-ambito"
          name="ambitoId"
          className="form-input"
          value={ambitoId}
          onChange={(e) => setAmbitoId(e.target.value)}
        >
          {ambitos.map((a) => (
            <option key={a.id} value={a.id}>{a.name}</option>
          ))}
        </select>
      </div>
      <div className="form-field">
        <label className="form-label" htmlFor="grupo-name">Nombre</label>
        <input
          id="grupo-name"
          ref={nombreRef}
          name="name"
          className="form-input"
          required
          minLength={5}
          maxLength={80}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="form-field">
        <label className="form-label" htmlFor="grupo-proposito">Propósito</label>
        <textarea
          id="grupo-proposito"
          name="proposito"
          className="form-textarea"
          rows={3}
          required
          minLength={20}
          maxLength={1000}
          value={proposito}
          onChange={(e) => setProposito(e.target.value)}
        />
      </div>
      <p className="text-xs text-muted">Nace solo cuando se suman {minimo} personas</p>
      {aviso}
      <button type="submit" className="btn btn-primary btn-sm" disabled={ocupado}>Proponer grupo</button>
      {state && 'error' in state && <p role="alert" className="alert alert-error">{state.error}</p>}
      {state && 'success' in state && <p className="alert alert-success">Tu grupo quedó propuesto.</p>}
    </form>
  );
}
