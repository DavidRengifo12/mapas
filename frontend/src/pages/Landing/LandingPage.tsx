import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { UserRole } from '../../types';
import './LandingPage.css';

export default function LandingPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState<UserRole>('aprendiz');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login — navigate to dashboard
    navigate('/elections');
  };

  return (
    <div className="landing-page" id="landing-page">
      {/* Hero — Student Image */}
      <div className="landing-page__hero">
        <img
          className="landing-page__hero-img"
          src="https://images.unsplash.com/photo-1523050854058-8df90110c476?w=600&h=900&fit=crop&crop=faces"
          alt="Estudiante SENA"
        />
      </div>

      {/* Right — Branding + Login */}
      <div className="landing-page__right">
        <div className="landing-page__branding">
          <h1 className="landing-page__logo-text">SIGEVA</h1>
          <p className="landing-page__subtitle">
            Sistema de gestión de votos para aprendices
          </p>
        </div>

        <div className="landing-page__form-wrapper">
          <form className="landing-page__form-card" onSubmit={handleSubmit}>
            {/* Role Toggle */}
            <div className="landing-page__toggle">
              <button
                type="button"
                className={`landing-page__toggle-btn ${role === 'aprendiz' ? 'landing-page__toggle-btn--active' : ''}`}
                onClick={() => setRole('aprendiz')}
              >
                Aprendiz
              </button>
              <button
                type="button"
                className={`landing-page__toggle-btn ${role === 'funcionario' ? 'landing-page__toggle-btn--active' : ''}`}
                onClick={() => setRole('funcionario')}
              >
                Funcionario
              </button>
            </div>

            {/* Email */}
            <div className="landing-page__field">
              <label className="landing-page__label" htmlFor="email">
                Correo electrónico
              </label>
              <input
                id="email"
                type="email"
                className="landing-page__input"
                placeholder="Ingrese su correo electrónico"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Password */}
            <div className="landing-page__field">
              <label className="landing-page__label" htmlFor="password">
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                className="landing-page__input"
                placeholder="Ingrese su contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {/* Submit */}
            <button type="submit" className="landing-page__submit" id="login-btn">
              Ingresar
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
