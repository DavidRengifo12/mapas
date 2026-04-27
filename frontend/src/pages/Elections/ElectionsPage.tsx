import { useEffect, useState } from 'react';
import type { Election } from '../../types';
import { getElections } from '../../services/electionService';
import ElectionCard from '../../components/ElectionCard/ElectionCard';
import './ElectionsPage.css';

export default function ElectionsPage() {
  const [elections, setElections] = useState<Election[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getElections().then((data) => {
      setElections(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return <p className="elections-page__empty">Cargando elecciones...</p>;
  }

  return (
    <div id="elections-page">
      <h2 className="elections-page__title">Elecciones Activas</h2>
      <div className="elections-page__grid">
        {elections.map((election) => (
          <ElectionCard key={election.id} election={election} />
        ))}
      </div>
      {elections.length === 0 && (
        <p className="elections-page__empty">
          No hay elecciones activas en este momento.
        </p>
      )}
    </div>
  );
}
