import { 
  UserRound,      // Para "Escala regional" (el busto de la persona)
  SmilePlus,      // Para "Cumplimiento regulatorio" (carita con el +)
  Heart,          // El corazón de la parte inferior izquierda
  Calendar,       // El calendario de la parte inferior derecha
  Briefcase,     // Para "Sostenibilidad financiera" (maletín)
  FileText,       // Para "Nómina de pensionados" (documento con persona)
  Leaf,           // Para "Nuevos actores" (hoja en el cuadro)
  Search          // Para "Envejecimiento poblacional" (el radar/cara)
} from 'lucide-react';

export default function Iconos() {
  return (
    <div style={{ display: 'flex', gap: '20px', padding: '20px' }}>
      {/* TRUCO: Usa strokeWidth={1.2} o {1.5} para que 
         se vean delgados como en tus fotos.
      */}
      <UserRound color="#e31919" size={40} strokeWidth={1.5} />
      <SmilePlus color="#e31919" size={40} strokeWidth={1.5} />
      <Briefcase color="#333" size={40} strokeWidth={1.2} />
      <Leaf />
    </div>
  );
}