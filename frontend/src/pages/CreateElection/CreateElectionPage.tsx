import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock } from 'lucide-react';
import './CreateElectionPage.css';

export default function CreateElectionPage() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endDate, setEndDate] = useState('');
  const [endTime, setEndTime] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock — just navigate back
    alert('Elección creada exitosamente (demo)');
    navigate('/elections');
  };

  return (
    <div className="create-election" id="create-election-page">
      <div className="create-election__header">
        <h2 className="create-election__title">Crear nueva elección</h2>
        <p className="create-election__subtitle">
          Complete el formulario para configurar una nueva votación.
        </p>
      </div>

      <form className="create-election__form" onSubmit={handleSubmit}>
        <h3 className="create-election__section-title">Ingresa los datos</h3>

        {/* Election name */}
        <div className="create-election__field">
          <label className="create-election__label" htmlFor="electionName">
            Nombre de la elección <span className="required">*</span>
          </label>
          <input
            id="electionName"
            type="text"
            className="create-election__input"
            placeholder="Ej. Representante de aprendices 2024"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        {/* Start date + time */}
        <div className="create-election__row">
          <div className="create-election__field">
            <label className="create-election__label" htmlFor="startDate">
              Fecha de inicio <span className="required">*</span>
            </label>
            <div className="create-election__input-icon">
              <Calendar size={18} />
              <input
                id="startDate"
                type="date"
                className="create-election__input"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="create-election__field">
            <label className="create-election__label" htmlFor="startTime">
              Hora de inicio <span className="required">*</span>
            </label>
            <div className="create-election__input-icon">
              <Clock size={18} />
              <input
                id="startTime"
                type="time"
                className="create-election__input"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                required
              />
            </div>
          </div>
        </div>

        {/* End date + time */}
        <div className="create-election__row">
          <div className="create-election__field">
            <label className="create-election__label" htmlFor="endDate">
              Fecha de cierre <span className="required">*</span>
            </label>
            <div className="create-election__input-icon">
              <Calendar size={18} />
              <input
                id="endDate"
                type="date"
                className="create-election__input"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="create-election__field">
            <label className="create-election__label" htmlFor="endTime">
              Hora fin <span className="required">*</span>
            </label>
            <div className="create-election__input-icon">
              <Clock size={18} />
              <input
                id="endTime"
                type="time"
                className="create-election__input"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                required
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="create-election__actions">
          <button type="submit" className="create-election__submit">
            Crear elección
          </button>
          <button
            type="button"
            className="create-election__cancel"
            onClick={() => navigate('/elections')}
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
