import { FolderOpen } from 'lucide-react';
import './FilesPage.css';

export default function FilesPage() {
  return (
    <div id="files-page">
      <h2 className="files-page__title">Ver Archivos</h2>
      <div className="files-page__empty">
        <FolderOpen className="files-page__empty-icon" size={56} />
        <p>No hay archivos cargados actualmente.</p>
        <p>Los archivos subidos aparecerán aquí.</p>
      </div>
    </div>
  );
}
