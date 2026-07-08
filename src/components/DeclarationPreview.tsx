import React from 'react';
import { ArrowLeft, Printer, Edit } from 'lucide-react';
import { DeclarationData } from '../types';
// @ts-ignore
import cokifimiLogo from '@/COKIFIMI-logo-1.png';

interface DeclarationPreviewProps {
  data: DeclarationData;
  onEdit: () => void;
  onBack: () => void;
}

export default function DeclarationPreview({ data, onEdit, onBack }: DeclarationPreviewProps) {
  // Trigger native print
  const handlePrint = () => {
    window.print();
  };

  // Helper to format date for display (convert YYYY-MM-DD to DD/MM/YYYY)
  const formatDate = (dateStr: string | undefined): string => {
    if (!dateStr) return '';
    if (dateStr.includes('/')) return dateStr; // already formatted
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }
    return dateStr;
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8" id="declaration-preview-container">
      {/* Upper Control Bar (HIDDEN IN PRINT) */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-5 flex flex-col md:flex-row justify-between items-center gap-4 print:hidden">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-500 hover:text-gray-700 focus:outline-none"
            title="Regresar a Editar"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full">Listo para Presentar</span>
            <h2 className="text-lg font-bold text-gray-900 mt-1">Declaración de {data.nombres} {data.apellido}</h2>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={onEdit}
            className="border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold text-sm px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5 focus:outline-none"
          >
            <Edit className="w-4 h-4" />
            Editar Formulario
          </button>

          <button
            onClick={handlePrint}
            className="bg-[#0F5A3E] hover:bg-[#0c4731] text-white font-bold text-sm px-5 py-2 rounded-lg transition-all flex items-center gap-1.5 shadow-md shadow-emerald-950/10 focus:outline-none"
            id="btn-print-pdf"
          >
            <Printer className="w-4 h-4" />
            Imprimir / Descargar PDF
          </button>
        </div>
      </div>

      {/* 2-PAGE DOCUMENT WRAPPER (This part matches the PDF style exactly) */}
      <div className="space-y-8 print:space-y-0" id="print-sheet-wrapper">
        
        {/* ========================================================================= */}
        {/* PAGE 1: DECLARATION HEADER AND PERSONAL INFO */}
        {/* ========================================================================= */}
        <div className="bg-white p-8 md:p-12 shadow-xl border border-gray-200 rounded-2xl mx-auto w-full max-w-[800px] aspect-[1/1.414] print:shadow-none print:border-none print:p-0 print:rounded-none print:m-0 print:max-w-none print:w-full print:aspect-auto flex flex-col justify-between" id="print-page-1">
          <div>
            {/* Header block (logo left, info right) */}
            <div className="border-b-2 border-[#0F5A3E] pb-4 mb-4 flex items-center justify-between gap-4">
              {/* Custom High-Quality Logo Image */}
              <div className="flex items-center gap-4">
                <img 
                  src={cokifimiLogo} 
                  alt="COKIFIMI Logo" 
                  className="w-[76px] h-[76px] object-contain rounded-lg border border-gray-200 shadow-sm shrink-0 bg-white"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left">
                  <h1 className="font-sans font-bold text-[#0F5A3E] text-base md:text-lg leading-tight tracking-tight uppercase">
                    Colegio de Kinesiólogos y Fisioterapeutas de Misiones
                  </h1>
                  <p className="text-[11px] text-gray-700 font-extrabold">Ley I N º 55 | Personería Jurídica N º 894</p>
                </div>
              </div>
              
              <div className="text-right font-sans text-[10.5px] text-gray-500 leading-normal max-w-[300px]">
                <p className="font-bold text-gray-700">Ramón García N º 942 (ex.134)</p>
                <p>Posadas - Misiones</p>
                <p>Tel: 03764421795</p>
                <p>Email: colegioklgosmisiones@gmail.com</p>
                <p className="font-bold underline text-[#0F5A3E]">www.cokifimi.org</p>
              </div>
            </div>

            {/* Document Title */}
            <h2 className="text-center font-sans font-extrabold text-[#0F5A3E] text-sm md:text-base tracking-wide border-b border-gray-200 pb-2 mb-4 uppercase">
              DECLARACIÓN JURADA - ACTUALIZACIÓN DE DATOS PERSONALES/PROFESIONALES.
            </h2>

            {/* Suscribing professional details (Page 1 top section) - NO PHOTO ARRIBA */}
            <div className="space-y-1.5 text-sm mb-5">
              <div className="flex gap-2 py-0.5">
                <span className="font-bold text-gray-800 text-[11px] md:text-[12px] w-[220px] shrink-0 uppercase">El/La que suscribe: Apellido</span>
                <span className="font-bold text-gray-900 text-sm uppercase">{data.apellido}</span>
              </div>
              <div className="flex gap-2 py-0.5">
                <span className="font-bold text-gray-800 text-[11px] md:text-[12px] w-[220px] shrink-0 uppercase">NOMBRE/S</span>
                <span className="font-bold text-gray-900 text-sm uppercase">{data.nombres}</span>
              </div>
              <div className="flex gap-2 py-0.5">
                <span className="font-bold text-gray-800 text-[11px] md:text-[12px] w-[220px] shrink-0 uppercase">Matrícula profesional</span>
                <span className="font-bold text-gray-900 text-sm">{data.matricula}</span>
              </div>
              <div className="flex gap-2 py-0.5">
                <span className="font-bold text-gray-800 text-[11px] md:text-[12px] w-[220px] shrink-0 uppercase">Fecha de matriculación</span>
                <span className="font-bold text-gray-900 text-sm">{formatDate(data.fechaMatriculacion)}</span>
              </div>
            </div>

            {/* Notification clause 1 */}
            <div className="text-center italic text-[11px] text-gray-800 leading-relaxed my-4 max-w-[680px] mx-auto font-bold">
              "Me notifico que la presente actualización de datos se debe cumplimentar ante de pasado 2 años de la presente fecha de la declaración jurada. (excluyente)."
            </div>

            {/* Presentation & Expiration dates */}
            <div className="space-y-1.5 text-sm mb-5">
              <div className="flex gap-2 py-0.5">
                <span className="font-bold text-gray-800 text-[11px] md:text-[12px] w-[220px] shrink-0 uppercase">Fecha presentación</span>
                <span className="font-bold text-gray-900 text-sm">{formatDate(data.fechaPresentacion)}</span>
              </div>
              <div className="flex gap-2 py-0.5">
                <span className="font-bold text-gray-800 text-[11px] md:text-[12px] w-[220px] shrink-0 uppercase">Fecha vencimiento:</span>
                <span className="font-bold text-red-600 text-sm">{formatDate(data.fechaVencimiento)}</span>
              </div>
            </div>

            {/* Notification clause 2 */}
            <div className="text-center font-bold text-[10.5px] text-gray-900 my-4 uppercase tracking-wide leading-relaxed max-w-[680px] mx-auto">
              "Pasada de fecha de vencimiento, 5 días de corridos – Me notifico de la BAJA AUTOMÁTICA DE MI MATRICULA PROVINCIAL"
            </div>

            {/* Legal / Sworn declaration declaration text */}
            <p className="text-[11px] text-gray-800 text-justify leading-relaxed mb-6">
              Declaro bajo juramento que los datos consignados en la presente son <strong>VERDADEROS</strong>, aceptando como válidas todas las notificaciones que se realicen en el futuro de dichas direcciones (domicilio personal, laboral y/o correo electrónico), comprometiéndome a notificar al Colegio de todas las modificaciones de los mismos dentro de los 5 días hábiles subsiguientes. Declaro conocer las normas –Ley I Nº 55, Digesto Jurídico y Decreto Nº 1290/90, Estatuto y Código de Ética, y todo aquellas disposiciones y resoluciones, actividades que se comuniquen a través de la página. <span className="underline font-semibold">www.cokifimi.org</span>
            </p>

            {/* Personal Data Section - Structured list matching page 1 list EXACTLY */}
            <div className="space-y-1.5 text-sm">
              {(() => {
                const fieldsPart1 = [
                  { label: 'D.N.I.', val: data.dni },
                  { label: 'CUIL/CUIT', val: data.cuilCuit },
                  { label: 'Fecha Nacimiento', val: formatDate(data.fechaNacimiento) },
                  { label: 'Sexo', val: data.sexo },
                  { label: 'Provincia de Nacimiento', val: data.provinciaNacimiento },
                  { label: 'Ciudad De Nacimiento', val: data.ciudadNacimiento },
                  { label: 'Nacionalidad', val: data.nacionalidad },
                  { label: 'Domicilio Actual', val: data.domicilioActual },
                  { label: 'Municipio/Localidad', val: data.municipioLocalidad },
                  { label: 'Código Postal', val: data.codigoPostal },
                  { label: 'Teléfono', val: data.telefono },
                  { label: 'Celular', val: data.celular },
                  { label: 'E-Mail', val: data.email },
                ];

                const fieldsPart2 = [
                  { label: 'Universidad', val: data.universidad },
                  { label: 'Título Universitario', val: data.tituloUniversitario },
                  { label: 'Fecha de emisión del título', val: formatDate(data.fechaEmisionTitulo) },
                  { label: 'Título por reválida', val: data.tituloRevalida }
                ];

                const renderRow = (row: any, idx: number) => {
                  const isEmail = row.label === 'E-Mail';
                  return (
                    <div key={idx} className="flex gap-2 py-0.5 text-sm">
                      <span className="font-bold text-gray-800 text-[11px] md:text-[12px] w-[220px] shrink-0 uppercase">
                        {row.label === 'D.N.I.' ? 'D.N.I:' : 
                         row.label === 'CUIL/CUIT' ? 'CUIL/CUIT:' : 
                         row.label === 'Fecha Nacimiento' ? 'Fecha Nacimiento:' : 
                         row.label === 'Sexo' ? 'Sexo:' : 
                         row.label === 'Teléfono' ? 'Teléfono:' : 
                         row.label === 'Celular' ? 'Celular:' : 
                         row.label === 'E-Mail' ? 'E-Mail:' : 
                         row.label}
                      </span>
                      <span className={`font-semibold text-gray-900 text-sm ${isEmail ? 'text-blue-700 underline uppercase font-mono' : 'uppercase'}`}>
                        {row.val || '—'}
                      </span>
                    </div>
                  );
                };

                return (
                  <div className="space-y-1">
                    {fieldsPart1.map(renderRow)}
                    <div className="h-4"></div> {/* Spacing before university credentials */}
                    {fieldsPart2.map(renderRow)}
                  </div>
                );
              })()}
            </div>
          </div>

          {/* Page 1 helper block */}
          <div className="flex items-center justify-between text-[8px] text-gray-400 font-mono mt-6 pt-2 border-t border-gray-100">
            <span>COKIFIMI DECLARACIÓN JURADA EN LÍNEA</span>
            <span>PÁGINA 1 DE 2</span>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* PAGE 2: PHOTOGRAPH AND FINAL SIGNATURES (MATCHES SCREENSHOT EXACTLY) */}
        {/* ========================================================================= */}
        <div className="bg-white p-8 md:p-12 shadow-xl border border-gray-200 rounded-2xl mx-auto w-full max-w-[800px] aspect-[1/1.414] print:shadow-none print:border-none print:p-0 print:rounded-none print:m-0 print:max-w-none print:w-full print:aspect-auto flex flex-col justify-between" id="print-page-2">
          <div>
            {/* Header block (logo left, info right) */}
            <div className="border-b-2 border-[#0F5A3E] pb-4 mb-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img 
                  src={cokifimiLogo} 
                  alt="COKIFIMI Logo" 
                  className="w-[76px] h-[76px] object-contain rounded-lg border border-gray-200 shadow-sm shrink-0 bg-white"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left">
                  <h1 className="font-sans font-bold text-[#0F5A3E] text-base md:text-lg leading-tight tracking-tight uppercase">
                    Colegio de Kinesiólogos y Fisioterapeutas de Misiones
                  </h1>
                  <p className="text-[11px] text-gray-700 font-extrabold">Ley I N º 55 | Personería Jurídica N º 894</p>
                </div>
              </div>
              
              <div className="text-right font-sans text-[10.5px] text-gray-500 leading-normal max-w-[300px]">
                <p className="font-bold text-gray-700">Ramón García N º 942 (ex.134)</p>
                <p>Posadas - Misiones</p>
                <p>Tel: 03764421795</p>
                <p>Email: colegioklgosmisiones@gmail.com</p>
                <p className="font-bold underline text-[#0F5A3E]">www.cokifimi.org</p>
              </div>
            </div>

            {/* Page 2 Fields List - Matching Screenshot 2 exactly */}
            <div className="space-y-1.5 text-sm mt-6">
              {(() => {
                const fieldsPage2 = [
                  { label: 'Universidad que reválida', val: data.universidadRevalida || 'OTRA, BORRAR Y ESCRIBIR' },
                  { label: 'Título Universitario de la reválida', val: data.tituloRevalidaNombre },
                  { label: 'Fecha de emisión del título por revalida', val: formatDate(data.fechaEmisionRevalida) },
                  { label: 'Especialidad Universidad', val: data.especialidadUniversidad },
                  { label: 'Actividad profesional pública', val: data.actividadPublica },
                  { label: 'Actividad profesional privada', val: data.actividadPrivada },
                  { label: 'Trabaja en un Consultorio/Área Kinésica', val: data.trabajaConsultorio },
                  { label: 'Domicilio del consultorio', val: data.domicilioConsultorio },
                  { label: 'Es Titular De Consultorio', val: data.esTitularConsultorio },
                  { label: 'Es Profesional Adjunto', val: data.esProfesionalAdjunto },
                  { label: 'Apellido y nombre titular del consultorio', val: data.nombreTitularConsultorio },
                  { label: 'Fecha de inicio de actividad en consultorio', val: formatDate(data.fechaInicioConsultorio) },
                  { label: 'Numero de Matricula', val: data.numeroMatriculaConsultorio }
                ];

                return fieldsPage2.map((row, idx) => (
                  <div key={idx} className="flex gap-2 py-0.5 text-sm">
                    <span className="font-bold text-gray-800 text-[11px] md:text-[12px] w-[260px] shrink-0 uppercase">
                      {row.label}
                    </span>
                    <span className="font-semibold text-gray-900 text-sm uppercase">
                      {row.val || ''}
                    </span>
                  </div>
                ));
              })()}
            </div>

            {/* Centered Photograph Container - FOTO ABAJO (Standard Carnet Format) */}
            <div className="flex flex-col items-center justify-center py-6 my-2 flex-1">
              <div className="w-[210px] h-[280px] border border-gray-300 bg-gray-50 flex flex-col items-center justify-center shadow-sm relative overflow-hidden rounded-md">
                {data.fotoUrl ? (
                  <img 
                    src={data.fotoUrl} 
                    alt="Foto Carnet" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="text-xs font-extrabold text-gray-400 text-center uppercase p-4 leading-tight">
                    SIN FOTOGRAFÍA<br/>DE CARNET
                  </div>
                )}
              </div>
            </div>
          </div>

          <div>
            {/* Signature and presentation date block (MATCHES USER SCREENSHOT EXACTLY) */}
            <div className="grid grid-cols-2 gap-8 border-t border-gray-200 pt-6 mt-4">
              {/* Left Column: Presentation Date */}
              <div className="flex flex-col justify-end text-center">
                <span className="font-sans text-base font-bold text-gray-900 pb-0.5">
                  {formatDate(data.fechaPresentacion)}
                </span>
                <span className="text-[10.5px] font-extrabold text-gray-500 uppercase tracking-wider">FECHA DE PRESENTACIÓN</span>
              </div>

              {/* Right Column: Signature field / Professional name & matricula */}
              <div className="flex flex-col items-center text-center justify-end">
                <div className="w-full max-w-[180px] border-b border-gray-300 h-10 mb-2"></div>
                
                <span className="font-sans text-base font-bold text-gray-900 uppercase">
                  {data.apellido} {data.nombres}
                </span>
                <span className="text-[10.5px] font-extrabold text-gray-500 uppercase tracking-wider">
                  Matrícula N.º {data.matricula}
                </span>
              </div>
            </div>

            {/* Page 2 helper block */}
            <div className="flex items-center justify-between text-[8px] text-gray-400 font-mono mt-8 pt-2 border-t border-gray-100">
              <span>COKIFIMI DECLARACIÓN JURADA EN LÍNEA</span>
              <span>PÁGINA 2 DE 2</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
