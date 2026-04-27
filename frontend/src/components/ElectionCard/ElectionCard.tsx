import { useNavigate } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import type { Election } from '../../types';
import './ElectionCard.css';

interface ElectionCardProps {
  election: Election;
}

export default function ElectionCard({ election }: ElectionCardProps) {
  const navigate = useNavigate();

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('es-CO', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <div className="election-card" id={`election-card-${election.id}`}>
      <h3 className="election-card__title">{election.name}</h3>
      <div className="election-card__date">
        <Calendar className="election-card__date-icon" size={18} />
        <span>
          {formatDate(election.startDate)} - {formatDate(election.endDate)}
        </span>
      </div>
      <p className="election-card__shift">
        Jornada: <strong>{election.shift}</strong>
      </p>
      <button
        className="election-card__btn"
        onClick={() => navigate(`/elections/${election.id}/results`)}
      >
        Detalles
      </button>
    </div>
  );
}
