export interface DeclarationData {
  id: string;
  createdAt: string;
  updatedAt: string;
  
  // Header / Control Info
  apellido: string;
  nombres: string;
  matricula: string;
  fechaMatriculacion: string;
  fechaPresentacion: string;
  fechaVencimiento: string;

  // Personal Info
  dni: string;
  cuilCuit: string;
  fechaNacimiento: string;
  sexo: 'MASCULINO' | 'FEMENINO' | 'OTRO';
  provinciaNacimiento: string;
  ciudadNacimiento: string;
  nacionalidad: string;
  domicilioActual: string;
  municipioLocalidad: string;
  codigoPostal: string;
  telefono: string;
  celular: string;
  email: string;

  // University Info
  universidad: string;
  tituloUniversitario: string;
  fechaEmisionTitulo: string;
  tituloRevalida: 'SI' | 'NO';
  universidadRevalida?: string;
  tituloRevalidaNombre?: string;
  fechaEmisionRevalida?: string;
  especialidadUniversidad?: string;

  // Professional Activity
  actividadPublica: string; // e.g. "NO EJERCE" or public institution
  actividadPrivada: string; // e.g. "CONSULTORIO PARTICULAR"
  trabajaConsultorio: 'SI' | 'NO';
  domicilioConsultorio?: string;
  esTitularConsultorio: 'SI' | 'NO';
  esProfesionalAdjunto: 'SI' | 'NO';
  nombreTitularConsultorio?: string;
  fechaInicioConsultorio?: string;
  numeroMatriculaConsultorio?: string;

  // Photo
  fotoUrl?: string; // base64 representation of uploaded/adjusted portrait
}

const getTodayString = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const getExpiryString = () => {
  const d = new Date();
  return `${d.getFullYear() + 2}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export const INITIAL_DECLARATION: DeclarationData = {
  id: '',
  createdAt: '',
  updatedAt: '',
  
  apellido: '',
  nombres: '',
  matricula: '',
  fechaMatriculacion: '',
  fechaPresentacion: getTodayString(),
  fechaVencimiento: getExpiryString(),

  dni: '',
  cuilCuit: '',
  fechaNacimiento: '',
  sexo: 'MASCULINO',
  provinciaNacimiento: 'MISIONES',
  ciudadNacimiento: '',
  nacionalidad: 'ARGENTINO/A',
  domicilioActual: '',
  municipioLocalidad: '',
  codigoPostal: '',
  telefono: 'NO POSEE',
  celular: '',
  email: '',

  universidad: '',
  tituloUniversitario: '',
  fechaEmisionTitulo: '',
  tituloRevalida: 'NO',
  universidadRevalida: '',
  tituloRevalidaNombre: '',
  fechaEmisionRevalida: '',
  especialidadUniversidad: '',

  actividadPublica: 'NO EJERCE',
  actividadPrivada: '',
  trabajaConsultorio: 'NO',
  domicilioConsultorio: '',
  esTitularConsultorio: 'NO',
  esProfesionalAdjunto: 'NO',
  nombreTitularConsultorio: '',
  fechaInicioConsultorio: '',
  numeroMatriculaConsultorio: '',
  
  fotoUrl: ''
};

export const MOCK_RONNY_MISHEL: DeclarationData = {
  id: 'mock-ronny-mishel',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  
  apellido: 'XISCATTI',
  nombres: 'RONNY MISHEL',
  matricula: '761',
  fechaMatriculacion: '2023-10-03',
  fechaPresentacion: '2026-06-16',
  fechaVencimiento: '2028-06-16',

  dni: '36.061.001',
  cuilCuit: '20-36061001-3',
  fechaNacimiento: '1991-07-15',
  sexo: 'MASCULINO',
  provinciaNacimiento: 'MISIONES',
  ciudadNacimiento: 'LEANDRO N. ALEM',
  nacionalidad: 'ARGENTINO/A',
  domicilioActual: 'AVENIDA VÉLEZ SARSFIELD N° 456',
  municipioLocalidad: 'LEANDRO N. ALEM',
  codigoPostal: '3315',
  telefono: 'NO POSEE',
  celular: '3754476963',
  email: 'XISCATTIRONNYMISHEL@GMAIL.COM',

  universidad: 'UNIVERSIDAD GASTÓN DACHARY',
  tituloUniversitario: 'LICENCIATURA EN KINESIOLOGÍA Y FISIATRÍA',
  fechaEmisionTitulo: '2023-01-21',
  tituloRevalida: 'NO',
  universidadRevalida: 'OTRA, BORRAR Y ESCRIBIR',
  tituloRevalidaNombre: '',
  fechaEmisionRevalida: '',
  especialidadUniversidad: 'R.P.G - ',

  actividadPublica: 'NO EJERCE',
  actividadPrivada: 'CONSULTORIO PARTICULAR',
  trabajaConsultorio: 'SI',
  domicilioConsultorio: 'CALLE 25 DE MAYO N° 366',
  esTitularConsultorio: 'SI',
  esProfesionalAdjunto: 'NO',
  nombreTitularConsultorio: '',
  fechaInicioConsultorio: '',
  numeroMatriculaConsultorio: '',
  
  // We can default this or let them set it, or load a realistic placeholder avatar in base64
  fotoUrl: ''
};
