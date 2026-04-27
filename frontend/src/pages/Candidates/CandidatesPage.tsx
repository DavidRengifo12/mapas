import { useEffect, useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import type { Candidate } from '../../types';
import { getCandidates } from '../../services/candidateService';
import DataTable, { type Column } from '../../components/DataTable/DataTable';
import './CandidatesPage.css';

export default function CandidatesPage() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCandidates().then((data) => {
      setCandidates(data);
      setLoading(false);
    });
  }, []);

  const handleDelete = (id: string) => {
    setCandidates((prev) => prev.filter((c) => c.id !== id));
  };

  const columns: Column<Candidate>[] = [
    {
      key: 'photo',
      header: 'Foto',
      render: (c) => (
        <img
          className="data-table__avatar"
          src={c.photo}
          alt={c.name}
        />
      ),
    },
    {
      key: 'name',
      header: 'Nombre Completo',
      render: (c) => <strong>{c.name}</strong>,
    },
    {
      key: 'program',
      header: 'Programa de Formación',
    },
    {
      key: 'description',
      header: 'Descripción',
    },
    {
      key: 'actions',
      header: 'Acciones',
      render: (c) => (
        <div className="data-table__actions">
          <button
            className="data-table__action-btn"
            title="Editar"
            onClick={() => alert(`Editar ${c.name} (demo)`)}
          >
            <Pencil size={16} />
          </button>
          <button
            className="data-table__action-btn data-table__action-btn--danger"
            title="Eliminar"
            onClick={() => handleDelete(c.id)}
          >
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  if (loading) {
    return <p>Cargando candidatos...</p>;
  }

  return (
    <div id="candidates-page">
      <h2 className="candidates-page__title">Gestión de Candidatos</h2>
      <div className="candidates-page__table-wrap">
        <DataTable
          columns={columns}
          data={candidates}
          keyExtractor={(c) => c.id}
        />
      </div>
    </div>
  );
}
