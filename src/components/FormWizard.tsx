import React, { useState, useRef, useEffect } from 'react';
import { 
  ChevronRight, 
  ChevronLeft, 
  Save, 
  User, 
  Phone, 
  GraduationCap, 
  FileText, 
  CheckCircle,
  RefreshCw,
  Info,
  Camera,
  Upload
} from 'lucide-react';
import { DeclarationData, MOCK_RONNY_MISHEL } from '../types';

const ARGENTINE_PROVINCES = [
  "BUENOS AIRES",
  "CATAMARCA",
  "CHACO",
  "CHUBUT",
  "CÓRDOBA",
  "CORRIENTES",
  "ENTRE RÍOS",
  "FORMOSA",
  "JUJUY",
  "LA PAMPA",
  "LA RIOJA",
  "MENDOZA",
  "MISIONES",
  "NEUQUÉN",
  "RÍO NEGRO",
  "SALTA",
  "SAN JUAN",
  "SAN LUIS",
  "SANTA CRUZ",
  "SANTA FE",
  "SANTIAGO DEL ESTERO",
  "TIERRA DEL FUEGO",
  "TUCUMÁN"
];

const MISIONES_CITIES = [
  "APÓSTOLES",
  "ARISTÓBULO DEL VALLE",
  "CAMPO GRANDE",
  "CERRO AZUL",
  "CONCEPCIÓN DE LA SIERRA",
  "DOS DE MAYO",
  "ELDORADO",
  "EL SOBERBIO",
  "JARDÍN AMÉRICA",
  "LEANDRO N. ALEM",
  "LIBERTAD",
  "MONTECARLO",
  "OBERÁ",
  "POSADAS",
  "PUERTO ESPERANZA",
  "PUERTO IGUAZÚ",
  "PUERTO RICO",
  "SAN IGNACIO",
  "SAN PEDRO",
  "SAN VICENTE",
  "SANTA ANA",
  "WANDA"
];

const PARAGUAYAN_DEPARTMENTS = [
  "ALTO PARANÁ",
  "AMAMBAY",
  "ASUNCIÓN (DISTRITO CAPITAL)",
  "BOQUERÓN",
  "CAAGUAZÚ",
  "CAAZAPÁ",
  "CANINDEYÚ",
  "CENTRAL",
  "CONCEPCIÓN",
  "CORDILLERA",
  "GUAIRÁ",
  "ITAPÚA",
  "MISIONES",
  "ÑEEMBUCÚ",
  "PARAGUARÍ",
  "PRESIDENTE HAYES",
  "SAN PEDRO"
];

const BRAZILIAN_STATES = [
  "ACRE",
  "ALAGOAS",
  "AMAPÁ",
  "AMAZONAS",
  "BAHIA",
  "CEARÁ",
  "DISTRITO FEDERAL",
  "ESPÍRITO SANTO",
  "GOIÁS",
  "MARANHÃO",
  "MATO GROSSO",
  "MATO GROSSO DO SUL",
  "MINAS GERAIS",
  "PARÁ",
  "PARAIBA",
  "PARANÁ",
  "PERNAMBUCO",
  "PIAUÍ",
  "RIO DE JANEIRO",
  "RIO GRANDE DO NORTE",
  "RIO GRANDE DO SUL",
  "RONDÔNIA",
  "RORAIMA",
  "SANTA CATARINA",
  "SÃO PAULO",
  "SERGIPE",
  "TOCANTINS"
];

const PARAGUAYAN_CITIES_BY_DEPT: Record<string, string[]> = {
  "ITAPÚA": [
    "ENCARNACIÓN",
    "CAMBYRETÁ",
    "CORONEL BOGADO",
    "BELLA VISTA",
    "HOHENAU",
    "OBLIGADO",
    "CARMEN DEL PARANÁ",
    "SAN COSME Y DAMIÁN",
    "SAN PEDRO DEL PARANÁ",
    "PIRAPÓ"
  ],
  "ASUNCIÓN (DISTRITO CAPITAL)": [
    "ASUNCIÓN"
  ],
  "CENTRAL": [
    "LUQUE",
    "SAN LORENZO",
    "CAPIATÁ",
    "LAMBARÉ",
    "FERNANDO DE LA MORA",
    "LIMPIO",
    "NEMBY",
    "VILLA ELISA",
    "MARIANO ROQUE ALONSO",
    "ITAUGRÁ"
  ],
  "ALTO PARANÁ": [
    "CIUDAD DEL ESTE",
    "HERNANDARIAS",
    "PRESIDENTE FRANCO",
    "MINGA GUAZÚ",
    "SANTA RITA"
  ],
  "MISIONES": [
    "SAN JUAN BAUTISTA",
    "SAN IGNACIO",
    "SANTA ROSA",
    "AYOLAS",
    "SANTIAGO"
  ]
};

const BRAZILIAN_CITIES_BY_STATE: Record<string, string[]> = {
  "PARANÁ": [
    "FOZ DO IGUAÇU",
    "CURITIBA",
    "LONDRINA",
    "MARINGÁ",
    "PONTA GROSSA",
    "CASCAVEL",
    "SÃO JOSÉ DOS PINHAIS"
  ],
  "RIO GRANDE DO SUL": [
    "PORTO ALEGRE",
    "CAXIAS DO SUL",
    "CANOAS",
    "PELOTAS",
    "SANTA MARIA",
    "URUGUAIANA",
    "PASSO FUNDO"
  ],
  "SANTA CATARINA": [
    "FLORIANÓPOLIS",
    "JOINVILLE",
    "BLUMENAU",
    "CHAPECÓ",
    "CRICIÚMA",
    "ITAJAÍ",
    "BALNEÁRIO CAMBORIÚ"
  ]
};

interface FormWizardProps {
  initialData: DeclarationData;
  onSave: (data: DeclarationData) => void;
  onCancel: () => void;
}

export default function FormWizard({ initialData, onSave, onCancel }: FormWizardProps) {
  const [formData, setFormData] = useState<DeclarationData>({ ...initialData });
  const [currentStep, setCurrentStep] = useState(0);
  const [imageError, setImageError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto-calculate expiration date when presentation date changes (2 years later)
  useEffect(() => {
    if (formData.fechaPresentacion) {
      try {
        let date: Date | null = null;
        if (formData.fechaPresentacion.includes('-')) {
          const parts = formData.fechaPresentacion.split('-');
          if (parts.length === 3) {
            if (parts[0].length === 4) {
              const year = parseInt(parts[0], 10);
              const month = parseInt(parts[1], 10) - 1;
              const day = parseInt(parts[2], 10);
              date = new Date(year, month, day);
            } else {
              const day = parseInt(parts[0], 10);
              const month = parseInt(parts[1], 10) - 1;
              const year = parseInt(parts[2], 10);
              date = new Date(year, month, day);
            }
          }
        } else if (formData.fechaPresentacion.includes('/')) {
          const parts = formData.fechaPresentacion.split('/');
          if (parts.length === 3) {
            if (parts[2].length === 4) {
              const day = parseInt(parts[0], 10);
              const month = parseInt(parts[1], 10) - 1;
              const year = parseInt(parts[2], 10);
              date = new Date(year, month, day);
            } else {
              const year = parseInt(parts[0], 10);
              const month = parseInt(parts[1], 10) - 1;
              const day = parseInt(parts[2], 10);
              date = new Date(year, month, day);
            }
          }
        }

        if (date && !isNaN(date.getTime())) {
          date.setFullYear(date.getFullYear() + 2);
          
          const expYear = date.getFullYear();
          const expMonth = String(date.getMonth() + 1).padStart(2, '0');
          const expDay = String(date.getDate()).padStart(2, '0');
          
          const targetVencimiento = `${expYear}-${expMonth}-${expDay}`;
          if (formData.fechaVencimiento !== targetVencimiento) {
            setFormData(prev => ({
              ...prev,
              fechaVencimiento: targetVencimiento
            }));
          }
        }
      } catch (e) {
        console.error('Error calculating expiry date', e);
      }
    }
  }, [formData.fechaPresentacion, formData.fechaVencimiento]);

  const steps = [
    { id: 'matricula', title: 'Matrícula', icon: FileText, desc: 'Datos del Colegio' },
    { id: 'personales', title: 'Personales', icon: User, desc: 'Identidad y Nacimiento' },
    { id: 'contacto', title: 'Contacto', icon: Phone, desc: 'Domicilio y Teléfonos' },
    { id: 'educacion', title: 'Educación', icon: GraduationCap, desc: 'Títulos y Universidad' },
    { id: 'foto', title: 'Fotografía', icon: Camera, desc: 'Foto de Carnet' }
  ];

  const updateField = (field: keyof DeclarationData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleLoadMock = () => {
    setFormData({ 
      ...MOCK_RONNY_MISHEL, 
      id: formData.id || 'dec_' + Date.now(),
      // Add a high-quality professional model photo as fallback if they want to test printing
      fotoUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400&h=400'
    });
    setCurrentStep(0);
  };

  // Drag and drop photo upload
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setImageError('El archivo seleccionado debe ser una imagen.');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setImageError('La imagen debe pesar menos de 2MB para evitar lentitud.');
      return;
    }

    setImageError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateField('fotoUrl', reader.result);
      }
    };
    reader.onerror = () => {
      setImageError('Error al leer el archivo.');
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setImageError('El archivo seleccionado debe ser una imagen.');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setImageError('La imagen debe pesar menos de 2MB.');
      return;
    }

    setImageError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateField('fotoUrl', reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep < steps.length - 1) {
      handleNext();
    } else {
      onSave({
        ...formData,
        id: formData.id || 'dec_' + Date.now(),
        createdAt: formData.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden max-w-4xl mx-auto" id="form-wizard">
      {/* Upper header */}
      <div className="bg-[#0F5A3E] px-6 py-5 text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Formulario de Declaración Jurada</h2>
          <p className="text-emerald-100 text-xs mt-1">Completa los pasos para generar tu ficha de matriculación y declaración jurada lista para presentar.</p>
        </div>
      </div>

      {/* Stepper progress indicator */}
      <div className="bg-gray-50 border-b border-gray-100 px-4 py-4 md:px-6">
        <div className="flex justify-between items-center overflow-x-auto gap-4 scrollbar-none">
          {steps.map((step, idx) => {
            const StepIcon = step.icon;
            const isCompleted = idx < currentStep;
            const isActive = idx === currentStep;

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setCurrentStep(idx)}
                className="flex items-center gap-2.5 min-w-max text-left group focus:outline-none"
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-xs transition-colors ${
                  isCompleted 
                    ? 'bg-emerald-50 text-emerald-800 border-2 border-emerald-500' 
                    : isActive 
                    ? 'bg-[#0F5A3E] text-white border-2 border-[#0F5A3E]' 
                    : 'bg-white text-gray-400 border border-gray-200 group-hover:border-gray-300'
                }`}>
                  {isCompleted ? <CheckCircle className="w-5 h-5 text-emerald-600" /> : idx + 1}
                </div>
                <div className="hidden sm:block text-left">
                  <p className={`text-xs font-bold leading-tight ${isActive ? 'text-gray-900' : 'text-gray-400 group-hover:text-gray-600'}`}>
                    {step.title}
                  </p>
                  <p className="text-[10px] text-gray-400 leading-none mt-0.5">{step.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Form content */}
      <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-8">
        
        {/* STEP 1: MATRÍCULA Y CONTROL */}
        {currentStep === 0 && (
          <div className="space-y-6 animate-fadeIn" id="step-matricula">
            <h3 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-2">Información de Matrícula Profesional</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5" htmlFor="apellido">Apellido *</label>
                <input
                  id="apellido"
                  type="text"
                  required
                  placeholder="Ej: XISCATTI"
                  value={formData.apellido}
                  onChange={e => updateField('apellido', e.target.value.toUpperCase())}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5" htmlFor="nombres">Nombre/s *</label>
                <input
                  id="nombres"
                  type="text"
                  required
                  placeholder="Ej: RONNY MISHEL"
                  value={formData.nombres}
                  onChange={e => updateField('nombres', e.target.value.toUpperCase())}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5" htmlFor="matricula">Nº Matrícula Profesional *</label>
                <input
                  id="matricula"
                  type="text"
                  required
                  placeholder="Ej: 761"
                  value={formData.matricula}
                  onChange={e => updateField('matricula', e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5" htmlFor="fechaMatriculacion">Fecha de Matriculación *</label>
                <input
                  id="fechaMatriculacion"
                  type="date"
                  required
                  value={formData.fechaMatriculacion}
                  onChange={e => updateField('fechaMatriculacion', e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5" htmlFor="fechaPresentacion">Fecha de Presentación *</label>
                <input
                  id="fechaPresentacion"
                  type="date"
                  required
                  value={formData.fechaPresentacion}
                  onChange={e => updateField('fechaPresentacion', e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Fecha de Vencimiento</label>
                <input
                  type="date"
                  disabled
                  value={formData.fechaVencimiento}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-500 cursor-not-allowed font-medium"
                />
                <span className="text-[10px] text-blue-700 mt-1 block">Calculado automáticamente (+2 años de vigencia)</span>
              </div>
            </div>
            
            <div className="bg-amber-50 rounded-xl p-4 border border-amber-200/60 flex gap-3">
              <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-amber-900">Nota sobre el vencimiento</h4>
                <p className="text-[11px] text-amber-800 mt-0.5 leading-relaxed">
                  La presente actualización de datos debe cumplimentarse antes de transcurridos los 2 años. Pasada la fecha de vencimiento, tras 5 días de corrido, se procederá a la <strong>BAJA AUTOMÁTICA DE LA MATRÍCULA PROVINCIAL</strong>.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: DATOS PERSONALES */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-fadeIn" id="step-personales">
            <h3 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-2">Información de Identidad</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5" htmlFor="dni">D.N.I. *</label>
                <input
                  id="dni"
                  type="text"
                  required
                  placeholder="Ej: 36.061.001"
                  value={formData.dni}
                  onChange={e => updateField('dni', e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5" htmlFor="cuilCuit">CUIL / CUIT *</label>
                <input
                  id="cuilCuit"
                  type="text"
                  required
                  placeholder="Ej: 20-36061001-3"
                  value={formData.cuilCuit}
                  onChange={e => updateField('cuilCuit', e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5" htmlFor="fechaNacimiento">Fecha de Nacimiento *</label>
                <input
                  id="fechaNacimiento"
                  type="date"
                  required
                  value={formData.fechaNacimiento}
                  onChange={e => updateField('fechaNacimiento', e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5" htmlFor="sexo">Sexo *</label>
                <select
                  id="sexo"
                  value={formData.sexo}
                  onChange={e => updateField('sexo', e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                >
                  <option value="MASCULINO">MASCULINO</option>
                  <option value="FEMENINO">FEMENINO</option>
                  <option value="OTRO">OTRO</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5" htmlFor="provinciaNacimiento">Provincia de Nacimiento *</label>
                {formData.nacionalidad === 'ARGENTINO/A' ? (
                  <select
                    id="provinciaNacimiento-select"
                    value={ARGENTINE_PROVINCES.includes(formData.provinciaNacimiento) ? formData.provinciaNacimiento : 'MISIONES'}
                    onChange={e => {
                      const val = e.target.value;
                      updateField('provinciaNacimiento', val);
                      if (val === 'MISIONES') {
                        updateField('ciudadNacimiento', 'LEANDRO N. ALEM');
                      } else {
                        updateField('ciudadNacimiento', '');
                      }
                    }}
                    className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                  >
                    {ARGENTINE_PROVINCES.map(prov => (
                      <option key={prov} value={prov}>{prov}</option>
                    ))}
                  </select>
                ) : formData.nacionalidad === 'PARAGUAYO/A' ? (
                  <select
                    id="provinciaNacimiento-select"
                    value={PARAGUAYAN_DEPARTMENTS.includes(formData.provinciaNacimiento) ? formData.provinciaNacimiento : 'ITAPÚA'}
                    onChange={e => {
                      const val = e.target.value;
                      updateField('provinciaNacimiento', val);
                      if (PARAGUAYAN_CITIES_BY_DEPT[val]) {
                        updateField('ciudadNacimiento', PARAGUAYAN_CITIES_BY_DEPT[val][0]);
                      } else {
                        updateField('ciudadNacimiento', '');
                      }
                    }}
                    className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                  >
                    {PARAGUAYAN_DEPARTMENTS.map(prov => (
                      <option key={prov} value={prov}>{prov}</option>
                    ))}
                  </select>
                ) : formData.nacionalidad === 'BRASILEÑO/A' ? (
                  <select
                    id="provinciaNacimiento-select"
                    value={BRAZILIAN_STATES.includes(formData.provinciaNacimiento) ? formData.provinciaNacimiento : 'PARANÁ'}
                    onChange={e => {
                      const val = e.target.value;
                      updateField('provinciaNacimiento', val);
                      if (BRAZILIAN_CITIES_BY_STATE[val]) {
                        updateField('ciudadNacimiento', BRAZILIAN_CITIES_BY_STATE[val][0]);
                      } else {
                        updateField('ciudadNacimiento', '');
                      }
                    }}
                    className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                  >
                    {BRAZILIAN_STATES.map(prov => (
                      <option key={prov} value={prov}>{prov}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    id="provinciaNacimiento"
                    type="text"
                    required
                    placeholder="Ej: DEPARTAMENTO / PROVINCIA"
                    value={formData.provinciaNacimiento}
                    onChange={e => updateField('provinciaNacimiento', e.target.value.toUpperCase())}
                    className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                  />
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5" htmlFor="ciudadNacimiento">Ciudad de Nacimiento *</label>
                {formData.nacionalidad === 'ARGENTINO/A' && formData.provinciaNacimiento === 'MISIONES' ? (
                  <>
                    <select
                      id="ciudadNacimiento-select"
                      value={MISIONES_CITIES.includes(formData.ciudadNacimiento) ? formData.ciudadNacimiento : 'OTRA'}
                      onChange={e => {
                        const val = e.target.value;
                        if (val === 'OTRA') {
                          updateField('ciudadNacimiento', '');
                        } else {
                          updateField('ciudadNacimiento', val);
                        }
                      }}
                      className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium mb-1.5"
                    >
                      {MISIONES_CITIES.map(city => (
                        <option key={city} value={city}>{city}</option>
                      ))}
                      <option value="OTRA">OTRA CIUDAD / LOCALIDAD...</option>
                    </select>

                    {(!MISIONES_CITIES.includes(formData.ciudadNacimiento) || formData.ciudadNacimiento === '') && (
                      <input
                        id="ciudadNacimiento"
                        type="text"
                        required
                        placeholder="Escriba la ciudad o localidad"
                        value={formData.ciudadNacimiento}
                        onChange={e => updateField('ciudadNacimiento', e.target.value.toUpperCase())}
                        className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                      />
                    )}
                  </>
                ) : formData.nacionalidad === 'PARAGUAYO/A' && PARAGUAYAN_CITIES_BY_DEPT[formData.provinciaNacimiento] ? (
                  <>
                    <select
                      id="ciudadNacimiento-select"
                      value={PARAGUAYAN_CITIES_BY_DEPT[formData.provinciaNacimiento].includes(formData.ciudadNacimiento) ? formData.ciudadNacimiento : 'OTRA'}
                      onChange={e => {
                        const val = e.target.value;
                        if (val === 'OTRA') {
                          updateField('ciudadNacimiento', '');
                        } else {
                          updateField('ciudadNacimiento', val);
                        }
                      }}
                      className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium mb-1.5"
                    >
                      {PARAGUAYAN_CITIES_BY_DEPT[formData.provinciaNacimiento].map(city => (
                        <option key={city} value={city}>{city}</option>
                      ))}
                      <option value="OTRA">OTRA CIUDAD / LOCALIDAD...</option>
                    </select>

                    {(!PARAGUAYAN_CITIES_BY_DEPT[formData.provinciaNacimiento].includes(formData.ciudadNacimiento) || formData.ciudadNacimiento === '') && (
                      <input
                        id="ciudadNacimiento"
                        type="text"
                        required
                        placeholder="Escriba la ciudad o localidad"
                        value={formData.ciudadNacimiento}
                        onChange={e => updateField('ciudadNacimiento', e.target.value.toUpperCase())}
                        className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                      />
                    )}
                  </>
                ) : formData.nacionalidad === 'BRASILEÑO/A' && BRAZILIAN_CITIES_BY_STATE[formData.provinciaNacimiento] ? (
                  <>
                    <select
                      id="ciudadNacimiento-select"
                      value={BRAZILIAN_CITIES_BY_STATE[formData.provinciaNacimiento].includes(formData.ciudadNacimiento) ? formData.ciudadNacimiento : 'OTRA'}
                      onChange={e => {
                        const val = e.target.value;
                        if (val === 'OTRA') {
                          updateField('ciudadNacimiento', '');
                        } else {
                          updateField('ciudadNacimiento', val);
                        }
                      }}
                      className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium mb-1.5"
                    >
                      {BRAZILIAN_CITIES_BY_STATE[formData.provinciaNacimiento].map(city => (
                        <option key={city} value={city}>{city}</option>
                      ))}
                      <option value="OTRA">OTRA CIUDAD / LOCALIDAD...</option>
                    </select>

                    {(!BRAZILIAN_CITIES_BY_STATE[formData.provinciaNacimiento].includes(formData.ciudadNacimiento) || formData.ciudadNacimiento === '') && (
                      <input
                        id="ciudadNacimiento"
                        type="text"
                        required
                        placeholder="Escriba la ciudad o localidad"
                        value={formData.ciudadNacimiento}
                        onChange={e => updateField('ciudadNacimiento', e.target.value.toUpperCase())}
                        className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                      />
                    )}
                  </>
                ) : (
                  <input
                    id="ciudadNacimiento"
                    type="text"
                    required
                    placeholder="Ej: CIUDAD DE NACIMIENTO"
                    value={formData.ciudadNacimiento}
                    onChange={e => updateField('ciudadNacimiento', e.target.value.toUpperCase())}
                    className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                  />
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5" htmlFor="nacionalidad">Nacionalidad *</label>
                <select
                  id="nacionalidad-select"
                  value={['ARGENTINO/A', 'PARAGUAYO/A', 'BRASILEÑO/A'].includes(formData.nacionalidad) ? formData.nacionalidad : 'OTRO'}
                  onChange={e => {
                    const val = e.target.value;
                    if (val === 'OTRO') {
                      setFormData(prev => ({
                        ...prev,
                        nacionalidad: '',
                        provinciaNacimiento: '',
                        ciudadNacimiento: ''
                      }));
                    } else {
                      if (val === 'ARGENTINO/A') {
                        setFormData(prev => ({
                          ...prev,
                          nacionalidad: 'ARGENTINO/A',
                          provinciaNacimiento: 'MISIONES',
                          ciudadNacimiento: 'LEANDRO N. ALEM'
                        }));
                      } else if (val === 'PARAGUAYO/A') {
                        setFormData(prev => ({
                          ...prev,
                          nacionalidad: 'PARAGUAYO/A',
                          provinciaNacimiento: 'ITAPÚA',
                          ciudadNacimiento: 'ENCARNACIÓN'
                        }));
                      } else if (val === 'BRASILEÑO/A') {
                        setFormData(prev => ({
                          ...prev,
                          nacionalidad: 'BRASILEÑO/A',
                          provinciaNacimiento: 'PARANÁ',
                          ciudadNacimiento: 'FOZ DO IGUAÇU'
                        }));
                      }
                    }
                  }}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium mb-1.5"
                >
                  <option value="ARGENTINO/A">ARGENTINO/A</option>
                  <option value="PARAGUAYO/A">PARAGUAYO/A</option>
                  <option value="BRASILEÑO/A">BRASILEÑO/A</option>
                  <option value="OTRO">OTRA NACIONALIDAD...</option>
                </select>
                
                {(!['ARGENTINO/A', 'PARAGUAYO/A', 'BRASILEÑO/A'].includes(formData.nacionalidad) || formData.nacionalidad === '') && (
                  <input
                    id="nacionalidad"
                    type="text"
                    required
                    placeholder="Escriba su nacionalidad"
                    value={formData.nacionalidad}
                    onChange={e => updateField('nacionalidad', e.target.value.toUpperCase())}
                    className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                  />
                )}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: CONTACTO */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-fadeIn" id="step-contacto">
            <h3 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-2">Información de Localización y Contacto</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5" htmlFor="domicilioActual">Domicilio Actual *</label>
                <input
                  id="domicilioActual"
                  type="text"
                  required
                  placeholder="Ej: AVENIDA VÉLEZ SARSFIELD N° 456"
                  value={formData.domicilioActual}
                  onChange={e => updateField('domicilioActual', e.target.value.toUpperCase())}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5" htmlFor="municipioLocalidad">Municipio / Localidad *</label>
                <input
                  id="municipioLocalidad"
                  type="text"
                  required
                  placeholder="Ej: LEANDRO N. ALEM"
                  value={formData.municipioLocalidad}
                  onChange={e => updateField('municipioLocalidad', e.target.value.toUpperCase())}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5" htmlFor="codigoPostal">Código Postal *</label>
                <input
                  id="codigoPostal"
                  type="text"
                  required
                  placeholder="Ej: 3315"
                  value={formData.codigoPostal}
                  onChange={e => updateField('codigoPostal', e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5" htmlFor="telefono">Teléfono Fijo</label>
                <input
                  id="telefono"
                  type="text"
                  placeholder="Ej: NO POSEE o 3754XXXXXX"
                  value={formData.telefono}
                  onChange={e => updateField('telefono', e.target.value.toUpperCase())}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5" htmlFor="celular">Celular *</label>
                <input
                  id="celular"
                  type="text"
                  required
                  placeholder="Ej: 3754476963"
                  value={formData.celular}
                  onChange={e => updateField('celular', e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono font-medium"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5" htmlFor="email">E-Mail *</label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="Ej: NOMBRE@DOMINIO.COM"
                  value={formData.email}
                  onChange={e => updateField('email', e.target.value.toUpperCase())}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: FORMACIÓN Y TÍTULOS */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-fadeIn" id="step-educacion">
            <h3 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-2">Información Académica</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5" htmlFor="universidad">Universidad emisora del título *</label>
                <input
                  id="universidad"
                  type="text"
                  required
                  placeholder="Ej: UNIVERSIDA GASTON DACHARY"
                  value={formData.universidad}
                  onChange={e => updateField('universidad', e.target.value.toUpperCase())}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5" htmlFor="tituloUniversitario">Título Universitario *</label>
                <input
                  id="tituloUniversitario"
                  type="text"
                  required
                  placeholder="Ej: LICENCIATURA EN KINESIOLOGÍA Y FISIATRÍA"
                  value={formData.tituloUniversitario}
                  onChange={e => updateField('tituloUniversitario', e.target.value.toUpperCase())}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5" htmlFor="fechaEmisionTitulo">Fecha de emisión del Título *</label>
                <input
                  id="fechaEmisionTitulo"
                  type="date"
                  required
                  value={formData.fechaEmisionTitulo}
                  onChange={e => updateField('fechaEmisionTitulo', e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5" htmlFor="especialidadUniversidad">Especialidad de Posgrado / Universidad</label>
                <input
                  id="especialidadUniversidad"
                  type="text"
                  placeholder="Ej: R.P.G - ..."
                  value={formData.especialidadUniversidad}
                  onChange={e => updateField('especialidadUniversidad', e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5" htmlFor="tituloRevalida">¿Título por reválida? *</label>
                <select
                  id="tituloRevalida"
                  value={formData.tituloRevalida}
                  onChange={e => updateField('tituloRevalida', e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                >
                  <option value="NO">NO</option>
                  <option value="SI">SI</option>
                </select>
              </div>

              {formData.tituloRevalida === 'SI' && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5" htmlFor="universidadRevalida">Universidad que revalida</label>
                    <input
                      id="universidadRevalida"
                      type="text"
                      placeholder="Ej: OTRA, BORRAR Y ESCRIBIR"
                      value={formData.universidadRevalida}
                      onChange={e => updateField('universidadRevalida', e.target.value.toUpperCase())}
                      className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5" htmlFor="tituloRevalidaNombre">Título de reválida</label>
                    <input
                      id="tituloRevalidaNombre"
                      type="text"
                      placeholder="Nombre del título revalidado"
                      value={formData.tituloRevalidaNombre}
                      onChange={e => updateField('tituloRevalidaNombre', e.target.value.toUpperCase())}
                      className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5" htmlFor="fechaEmisionRevalida">Fecha emisión de título revalidado</label>
                    <input
                      id="fechaEmisionRevalida"
                      type="date"
                      value={formData.fechaEmisionRevalida}
                      onChange={e => updateField('fechaEmisionRevalida', e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* STEP 5: FOTOGRAFÍA DE PERFIL */}
        {currentStep === 4 && (
          <div className="space-y-6 animate-fadeIn animate-duration-300" id="step-foto">
            <div>
              <h3 className="text-base font-bold text-[#0F5A3E] border-b border-gray-100 pb-2">Fotografía para la Declaración Jurada</h3>
              <p className="text-gray-500 text-xs mt-1">Sube una fotografía de perfil nítida y formal en formato carnet.</p>
            </div>
            
            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* Image Preview Container */}
              <div className="w-48 h-48 rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center overflow-hidden bg-gray-50 relative shrink-0 group">
                {formData.fotoUrl ? (
                  <>
                    <img 
                      src={formData.fotoUrl} 
                      alt="Foto de perfil" 
                      className="w-full h-full object-cover animate-fadeIn"
                      referrerPolicy="no-referrer"
                    />
                    <button
                      type="button"
                      onClick={() => updateField('fotoUrl', '')}
                      className="absolute inset-0 bg-black/65 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-xs font-bold transition-opacity duration-200 focus:outline-none cursor-pointer"
                    >
                      Remover Foto
                    </button>
                  </>
                ) : (
                  <div className="text-center p-4">
                    <Camera className="w-10 h-10 text-gray-400 mx-auto mb-2" />
                    <span className="text-xs text-gray-500 font-semibold">Sin fotografía</span>
                  </div>
                )}
              </div>

              {/* Upload Drop Zone */}
              <div 
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 w-full border-2 border-dashed border-emerald-300 hover:border-[#0F5A3E] bg-emerald-50/10 hover:bg-emerald-50/20 rounded-xl p-6 text-center cursor-pointer transition-all duration-200"
              >
                <Upload className="w-8 h-8 text-[#0F5A3E] mx-auto mb-3" />
                <h4 className="text-sm font-bold text-gray-900">Arrastra tu fotografía aquí</h4>
                <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">Soporta JPG, PNG o JPEG. Tamaño máximo de 2MB. Es recomendable una foto de carnet formal con fondo liso.</p>
                <div className="mt-4">
                  <span className="bg-[#0F5A3E] text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm hover:bg-[#0c4731] transition-all">Seleccionar Archivo</span>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </div>
            </div>

            {imageError && (
              <p className="text-xs font-semibold text-red-600 bg-red-50 p-2.5 rounded-lg border border-red-100">{imageError}</p>
            )}
          </div>
        )}

        {/* Navigation actions */}
        <div className="flex justify-between items-center pt-6 border-t border-gray-100">
          <button
            type="button"
            onClick={onCancel}
            className="text-red-500 hover:text-red-750 hover:bg-red-50 font-semibold text-sm px-4 py-2 rounded-lg transition-colors"
          >
            Limpiar Formulario
          </button>

          <div className="flex gap-3">
            {currentStep > 0 && (
              <button
                type="button"
                onClick={handlePrev}
                className="border border-gray-300 hover:bg-gray-50 active:bg-gray-100 text-gray-700 font-semibold text-sm px-4 py-2 rounded-lg transition-colors flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" />
                Anterior
              </button>
            )}

            {currentStep < steps.length - 1 ? (
              <button
                key="btn-next"
                type="button"
                onClick={handleNext}
                className="bg-[#0F5A3E] hover:bg-[#0c4731] active:bg-[#093524] text-white font-semibold text-sm px-4 py-2 rounded-lg transition-colors flex items-center gap-1 shadow-md shadow-emerald-900/10"
              >
                Siguiente
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                key="btn-save"
                type="submit"
                className="bg-gradient-to-r from-[#0F5A3E] to-[#0c4731] hover:from-[#0c4731] hover:to-[#083021] text-white font-bold text-sm px-5 py-2 rounded-lg transition-all flex items-center gap-2 shadow-md shadow-emerald-950/15"
                id="btn-save-declaration"
              >
                <Save className="w-4 h-4" />
                Guardar y Previsualizar
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
