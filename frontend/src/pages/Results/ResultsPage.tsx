import { useEffect, useState } from 'react';
import type { ElectionResults } from '../../types';
import { getElectionResults } from '../../services/electionService';
import ProgressBar from '../../components/ProgressBar/ProgressBar';
import './ResultsPage.css';

export default function ResultsPage() {
  const [results, setResults] = useState<ElectionResults | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getElectionResults('3').then((data) => {
      setResults(data);
      setLoading(false);
    });
  }, []);

  if (loading || !results) {
    return <p>Cargando resultados...</p>;
  }

  return (
    <div className="results-page" id="results-page">
      {/* Header */}
      <div>
        <h2 className="results-page__title">Panel de Métricas y Resultados</h2>
        <p className="results-page__election-name">{results.electionName}</p>
      </div>

      {/* General Summary */}
      <div className="results-page__summary">
        <h3 className="results-page__summary-title">Resumen General</h3>
        <div className="results-page__stats">
          <div className="results-page__stat">
            <span className="results-page__stat-label">Aprendices Habilitados</span>
            <span className="results-page__stat-value">{results.totalEnabled}</span>
          </div>
          <div className="results-page__stat">
            <span className="results-page__stat-label">Votos Emitidos</span>
            <span className="results-page__stat-value">{results.totalVotes}</span>
          </div>
          <div className="results-page__stat">
            <span className="results-page__stat-label">Participación</span>
            <span className="results-page__stat-value results-page__stat-value--accent">
              {results.participation}%
            </span>
          </div>
          <div className="results-page__stat">
            <span className="results-page__stat-label">Inicio</span>
            <span className="results-page__stat-value results-page__stat-value--small">
              {results.startDate}
            </span>
          </div>
          <div className="results-page__stat">
            <span className="results-page__stat-label">Centro de Formación</span>
            <span className="results-page__stat-value results-page__stat-value--small">
              {results.center}
            </span>
          </div>
          <div className="results-page__stat">
            <span className="results-page__stat-label">Jornada</span>
            <span className="results-page__stat-value results-page__stat-value--small">
              {results.shift}
            </span>
          </div>
          <div className="results-page__stat">
            <span className="results-page__stat-label">Cierre</span>
            <span className="results-page__stat-value results-page__stat-value--small">
              {results.endDate}
            </span>
          </div>
        </div>
      </div>

      {/* Results table + Distribution chart */}
      <div className="results-page__cards">
        {/* Resultados por Candidato */}
        <div className="results-page__card">
          <h3 className="results-page__card-title">Resultados por Candidato</h3>
          <table className="results-page__table">
            <thead>
              <tr>
                <th>Candidato</th>
                <th>Votos</th>
                <th>Porcentaje</th>
              </tr>
            </thead>
            <tbody>
              {results.candidateResults.map((cr) => (
                <tr key={cr.candidateId}>
                  <td>{cr.candidateName}</td>
                  <td>{cr.votes}</td>
                  <td className="percentage">{cr.percentage}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Distribución de Votos */}
        <div className="results-page__card">
          <h3 className="results-page__card-title">Distribución de Votos</h3>
          <div className="results-page__distribution">
            {results.candidateResults.map((cr) => (
              <ProgressBar
                key={cr.candidateId}
                label={cr.candidateName}
                percentage={cr.percentage}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
