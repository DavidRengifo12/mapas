import { useState } from 'react';
import type { Apprentice } from '../../types';
import { uploadApprentices } from '../../services/apprenticeService';
import FileUpload from '../../components/FileUpload/FileUpload';
import DataTable, { type Column } from '../../components/DataTable/DataTable';
import './UploadApprenticesPage.css';

const previewColumns: Column<Apprentice>[] = [
  { key: 'name', header: 'Nombre' },
  { key: 'document', header: 'Documento' },
  { key: 'email', header: 'Correo' },
  { key: 'program', header: 'Programa de Formación' },
  { key: 'shift', header: 'Jornada' },
];

export default function UploadApprenticesPage() {
  const [previewData, setPreviewData] = useState<Apprentice[]>([]);
  const [uploaded, setUploaded] = useState(false);

  const handleFileSelect = async (file: File) => {
    const data = await uploadApprentices(file);
    setPreviewData(data);
  };

  const handleConfirm = () => {
    setUploaded(true);
    alert('Aprendices cargados exitosamente (demo)');
  };

  return (
    <div id="upload-page">
      <h2 className="upload-page__title">Subir Aprendices</h2>
      <p className="upload-page__subtitle">
        Seleccione un archivo Excel con los datos de los aprendices para cargarlos al sistema.
      </p>

      <FileUpload onFileSelect={handleFileSelect} />

      {previewData.length > 0 && (
        <div className="upload-page__preview">
          <h3 className="upload-page__preview-title">
            Vista previa de datos ({previewData.length} registros)
          </h3>
          <div className="upload-page__table-wrap">
            <DataTable
              columns={previewColumns}
              data={previewData}
              keyExtractor={(a) => a.id}
            />
          </div>
          {!uploaded && (
            <div className="upload-page__submit-row">
              <button
                className="upload-page__submit-btn"
                onClick={handleConfirm}
              >
                Confirmar carga
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
