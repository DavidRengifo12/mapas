import React from 'react';

// 1. LA INTERFACE (Un solo lugar para definir los datos)
interface ProcessTimelineProps {
  // Una lista de objetos con título y descripción
  steps: {
    title: string;
    description: string;
  }[];
  // Color opcional para los números (por defecto el rosa de tu imagen)
  accentColor?: string; 
}

// 2. EL COMPONENTE (Lógica y Diseño unificados)
const ProcessTimeline: React.FC<ProcessTimelineProps> = ({ 
  steps, 
  accentColor = "text-rose-500" 
}) => {
  return (
    <div className="w-full bg-gray-50 py-12 px-4">
      <nav aria-label="Proceso de trabajo" className="max-w-3xl mx-auto">
        <ol className="flex flex-col">
          {steps.map((step, index) => {
            const isLast = index === steps.length - 1;
            const stepNumber = (index + 1).toString().padStart(2, '0');

            return (
              <li key={index} className="group relative flex gap-6 pb-12 last:pb-0">
                
                {/* LÍNEA VERTICAL: Se oculta en el último paso */}
                {!isLast && (
                  <span 
                    className="absolute left-[11px] top-[28px] h-full w-[1.5px] bg-gray-200" 
                    aria-hidden="true" 
                  />
                )}

                {/* PUNTO GRIS (Bullet) */}
                <div className="relative flex flex-col items-center">
                  <div className="z-10 h-6 w-6 rounded-full border-4 border-white bg-gray-300 shadow-sm ring-1 ring-gray-100" />
                </div>

                {/* TARJETA DE CONTENIDO (Responsive: se adapta de móvil a desktop) */}
                <div className="flex-1 rounded-sm border border-gray-100 bg-white p-6 shadow-sm transition-all hover:shadow-md md:flex md:items-center md:gap-10">
                  
                  {/* NÚMERO (01, 02, etc.) */}
                  <span className={`text-4xl font-light tracking-tighter ${accentColor} md:min-w-[75px]`}>
                    {stepNumber}.
                  </span>
                  
                  {/* TEXTOS */}
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-gray-500 leading-relaxed text-sm md:text-base">
                      {step.description}
                    </p>
                  </div>

                </div>
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
};

// 3. EJEMPLO DE USO (Así es como le pasas la data)
export default function App() {
  const misPasos = [
    { 
      title: "Evaluación de necesidades", 
      description: "Entendemos tu contexto y los perfiles requeridos." 
    },
    { 
      title: "Selección y validación", 
      description: "Preseleccionamos y evaluamos técnicamente a los candidatos." 
    },
    { 
      title: "Formalización", 
      description: "Acuerdos transparentes y soporte completo en contratación." 
    },
    { 
      title: "Ejecución", 
      description: "El equipo se integra a tus operaciones con seguimiento constante." 
    }
  ];

  return (
    <ProcessTimeline 
      steps={misPasos} 
      accentColor="text-blue-500" // Prueba cambiarlo a 'text-blue-500'
    />
  );
}