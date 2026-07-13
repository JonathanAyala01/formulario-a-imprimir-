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

type Field = {
  label: string;
  value?: string;
  wide?: boolean;
};

export default function DeclarationPreview({ data, onEdit, onBack }: DeclarationPreviewProps) {
  const handlePrint = () => {
    const printSource = document.getElementById('print-sheet-wrapper');
    if (!printSource) {
      window.print();
      return;
    }

    const printWindow = window.open('', '_blank', 'width=1200,height=1600');
    if (!printWindow) {
      window.print();
      return;
    }

    const styles = Array.from(document.querySelectorAll('link[rel="stylesheet"], style'))
      .map((node) => node.outerHTML)
      .join('\n');

    const printHtml = `
      <!doctype html>
      <html lang="es">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Declaracion jurada</title>
          ${styles}
          <style>
            @page { size: A4 portrait; margin: 0; }
            html, body {
              margin: 0;
              padding: 0;
              background: #fff;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
            body { width: 100%; }
            .print-sheet { width: 100%; }
            .print-only-page {
              break-after: page;
              page-break-after: always;
            }
            .print-only-page:last-child {
              break-after: auto;
              page-break-after: auto;
            }
          </style>
        </head>
        <body>
          <div class="print-sheet">
            ${printSource.innerHTML}
          </div>
        </body>
      </html>
    `;

    printWindow.document.open();
    printWindow.document.write(printHtml);
    printWindow.document.close();

    const triggerPrint = () => {
      setTimeout(() => {
        printWindow.focus();
        printWindow.print();
        printWindow.close();
      }, 250);
    };

    const printImages = Array.from(printWindow.document.images);
    if (printImages.length === 0) {
      triggerPrint();
      return;
    }

    let loaded = 0;
    const finish = () => {
      loaded += 1;
      if (loaded >= printImages.length) {
        triggerPrint();
      }
    };

    printImages.forEach((img) => {
      if (img.complete) {
        finish();
      } else {
        img.onload = finish;
        img.onerror = finish;
      }
    });
  };

  const formatDate = (dateStr: string | undefined): string => {
    if (!dateStr) return '';
    if (dateStr.includes('/')) return dateStr;
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }
    return dateStr;
  };

  const renderField = (field: Field, index: number) => (
    <div
      key={`${field.label}-${index}`}
      className="flex flex-nowrap items-start justify-center gap-4 py-[1px] w-full max-w-[640px] mx-auto"
    >
      <span className="w-[245px] shrink-0 text-[11px] md:text-[12px] font-bold text-gray-900 uppercase leading-tight whitespace-nowrap">
        {field.label}
      </span>
      <span
        className={`min-w-0 flex-1 text-[11px] md:text-[12px] font-normal text-gray-900 ${
          field.wide ? 'leading-relaxed' : 'uppercase'
        } text-left whitespace-nowrap`}
      >
        {field.value || '—'}
      </span>
    </div>
  );

  const renderHeader = () => (
    <div className="pb-2 mb-2 flex items-start gap-5">
      <div className="flex items-start justify-start pt-1">
        <img
          src={cokifimiLogo}
          alt="COKIFIMI Logo"
          className="w-[112px] h-[112px] object-contain shrink-0 bg-white"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="flex-1 text-center leading-tight text-[#111111] pt-1">
        <div className="font-serif font-bold text-[13px] md:text-[14px] uppercase">
          Colegio de Kinesiólogos y Fisioterapeutas de Misiones
        </div>
        <div className="font-serif font-bold text-[13px] md:text-[14px] uppercase mt-1">Ley I N° 55</div>
        <div className="font-serif font-bold text-[13px] md:text-[14px] uppercase mt-1">Personería Jurídica N° 894</div>
        <div className="font-serif font-bold text-[13px] md:text-[14px] uppercase mt-1">
          Ramón García N° 942 (ex.134) - Posadas - Misiones
        </div>
        <div className="font-serif font-bold text-[13px] md:text-[14px] uppercase mt-1">
          Tel: 0376441795 - Email: colegioklgosmisiones@gmail.com
        </div>
        <div className="font-serif font-bold text-[13px] md:text-[14px] uppercase mt-1">
          Pag.www.cokifimi.org
        </div>
      </div>
    </div>
  );

  const page1Fields: Field[] = [
    { label: 'DNI', value: data.dni },
    { label: 'CUIL / CUIT', value: data.cuilCuit },
    { label: 'Fecha de nacimiento', value: formatDate(data.fechaNacimiento) },
    { label: 'Sexo', value: data.sexo },
    { label: 'Provincia de nacimiento', value: data.provinciaNacimiento },
    { label: 'Ciudad de nacimiento', value: data.ciudadNacimiento },
    { label: 'Nacionalidad', value: data.nacionalidad },
    { label: 'Domicilio actual', value: data.domicilioActual, wide: true },
    { label: 'Municipio / localidad', value: data.municipioLocalidad },
    { label: 'Codigo postal', value: data.codigoPostal },
    { label: 'Telefono', value: data.telefono },
    { label: 'Celular', value: data.celular },
    { label: 'E-mail', value: data.email, wide: true },
    { label: 'Universidad', value: data.universidad, wide: true },
    { label: 'Titulo universitario', value: data.tituloUniversitario, wide: true },
    { label: 'Fecha de emision del titulo', value: formatDate(data.fechaEmisionTitulo) },
    { label: 'Titulo por reválida', value: data.tituloRevalida },
  ];

  const page2Fields: Field[] = [
    { label: 'Universidad que revalida', value: data.universidadRevalida || '' },
    { label: 'Titulo universitario de la reválida', value: data.tituloRevalidaNombre || '' },
    { label: 'Fecha de emision del titulo por reválida', value: formatDate(data.fechaEmisionRevalida) },
    { label: 'Especialidad universidad', value: data.especialidadUniversidad || '' },
    { label: 'Actividad profesional publica', value: data.actividadPublica },
    { label: 'Actividad profesional privada', value: data.actividadPrivada },
    { label: 'Trabaja en consultorio / area kinésica', value: data.trabajaConsultorio },
    { label: 'Domicilio del consultorio', value: data.domicilioConsultorio || '', wide: true },
    { label: 'Es titular de consultorio', value: data.esTitularConsultorio },
    { label: 'Es profesional adjunto', value: data.esProfesionalAdjunto },
    { label: 'Apellido y nombre titular del consultorio', value: data.nombreTitularConsultorio || '', wide: true },
    { label: 'Fecha de inicio de actividad', value: formatDate(data.fechaInicioConsultorio) },
    { label: 'Numero de matricula', value: data.numeroMatriculaConsultorio || '' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8" id="declaration-preview-container">
      <div className="bg-gradient-to-r from-emerald-950 via-[#0F5A3E] to-emerald-900 rounded-3xl shadow-[0_18px_50px_rgba(15,90,62,0.18)] border border-emerald-900/15 p-5 md:p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-5 print:hidden">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2.5 bg-white/10 hover:bg-white/20 rounded-xl transition-colors text-white focus:outline-none backdrop-blur"
            title="Regresar a editar"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="text-white">
            <span className="inline-flex items-center bg-white/15 text-white text-[11px] font-bold px-2.5 py-1 rounded-full tracking-wide uppercase">
              Vista lista para imprimir
            </span>
            <h2 className="text-xl md:text-2xl font-black mt-2 leading-tight">
              Declaracion de {data.nombres} {data.apellido}
            </h2>
            <p className="text-emerald-50/80 text-sm mt-1">
              El boton exporta exactamente las 2 hojas que ves en pantalla.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 md:justify-end">
          <button
            onClick={onEdit}
            className="border border-white/20 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-4 py-2.5 rounded-xl transition-colors flex items-center gap-1.5 focus:outline-none backdrop-blur"
          >
            <Edit className="w-4 h-4" />
            Editar formulario
          </button>

          <button
            onClick={handlePrint}
            className="bg-white hover:bg-emerald-50 text-[#0F5A3E] font-bold text-sm px-5 py-2.5 rounded-xl transition-all flex items-center gap-1.5 shadow-lg shadow-emerald-950/15 focus:outline-none"
            id="btn-print-pdf"
          >
            <Printer className="w-4 h-4" />
            Descargar PDF / Imprimir
          </button>
        </div>
      </div>

      <div className="space-y-10 print:space-y-0" id="print-sheet-wrapper">
        <section
          className="print-only-page bg-white p-4 md:p-6 shadow-xl border border-gray-200 rounded-[28px] mx-auto w-full max-w-[800px] aspect-[1/1.414] print:shadow-none print:border-none print:p-0 print:rounded-none print:m-0 print:max-w-none print:w-full print:aspect-auto flex flex-col justify-between"
          id="print-page-1"
        >
          <div className="pt-0 w-full">
            {renderHeader()}

            <h2 className="text-center font-sans font-extrabold text-[#0F5A3E] text-[12px] md:text-[13px] tracking-[0.04em] border-b border-gray-200 pb-2 mb-3 uppercase">
              Declaracion jurada - actualizacion de datos personales/profesionales
            </h2>

            <div className="grid grid-cols-1 gap-y-0 mb-1 max-w-[640px] mx-auto w-full">
              <div className="flex flex-nowrap items-start justify-center gap-3 py-[1px] w-full">
                <span className="w-[245px] shrink-0 font-bold text-gray-900 text-[12px] uppercase whitespace-nowrap">
                  Apellido
                </span>
                <span className="min-w-0 flex-1 text-[12px] text-gray-900 uppercase whitespace-nowrap">
                  {data.apellido}
                </span>
              </div>
              <div className="flex flex-nowrap items-start justify-center gap-3 py-[1px] w-full">
                <span className="w-[245px] shrink-0 font-bold text-gray-900 text-[12px] uppercase whitespace-nowrap">
                  Nombre/s
                </span>
                <span className="min-w-0 flex-1 text-[12px] text-gray-900 uppercase whitespace-nowrap">
                  {data.nombres}
                </span>
              </div>
              <div className="flex flex-nowrap items-start justify-center gap-3 py-[1px] w-full">
                <span className="w-[245px] shrink-0 font-bold text-gray-900 text-[12px] uppercase whitespace-nowrap">
                  Matricula profesional
                </span>
                <span className="min-w-0 flex-1 text-[12px] text-gray-900 whitespace-nowrap">
                  {data.matricula}
                </span>
              </div>
              <div className="flex flex-nowrap items-start justify-center gap-3 py-[1px] w-full">
                <span className="w-[245px] shrink-0 font-bold text-gray-900 text-[12px] uppercase whitespace-nowrap">
                  Fecha de matriculacion
                </span>
                <span className="min-w-0 flex-1 text-[12px] text-gray-900 whitespace-nowrap">
                  {formatDate(data.fechaMatriculacion)}
                </span>
              </div>
            </div>

            <div className="text-center italic text-[10px] text-gray-800 leading-relaxed mt-0 mb-1 max-w-[640px] mx-auto w-full font-bold">
              "Me notifico que la presente actualizacion de datos debe cumplimentarse antes de transcurridos 2 anos desde la fecha de la declaracion jurada."
            </div>

            <div className="grid grid-cols-1 gap-y-0 mb-4 max-w-[640px] mx-auto w-full">
              <div className="flex flex-nowrap items-start justify-center gap-3 py-[1px] w-full">
                <span className="w-[245px] shrink-0 font-bold text-gray-900 text-[12px] uppercase whitespace-nowrap">
                  Fecha presentacion
                </span>
                <span className="min-w-0 flex-1 text-[12px] text-gray-900 whitespace-nowrap">
                  {formatDate(data.fechaPresentacion)}
                </span>
              </div>
              <div className="flex flex-nowrap items-start justify-center gap-3 py-[1px] w-full">
                <span className="w-[245px] shrink-0 font-bold text-gray-900 text-[12px] uppercase whitespace-nowrap">
                  Fecha vencimiento
                </span>
                <span className="min-w-0 flex-1 font-bold text-red-600 text-[12px] whitespace-nowrap">
                  {formatDate(data.fechaVencimiento)}
                </span>
              </div>
            </div>

            <div className="text-center font-bold text-[10px] text-gray-900 my-2 uppercase tracking-wide leading-relaxed max-w-[640px] mx-auto">
              "Pasada la fecha de vencimiento, y cumplidos 5 dias corridos, me notifico de la baja automatica de mi matricula provincial"
            </div>

            <p className="text-[10.5px] text-gray-800 text-justify leading-relaxed mb-4 max-w-[640px] mx-auto">
              Declaro bajo juramento que los datos consignados en la presente son <strong>VERDADEROS</strong>, aceptando como validas todas las notificaciones que se realicen en el futuro de dichas direcciones (domicilio personal, laboral y/o correo electronico), comprometiendome a notificar al Colegio de todas las modificaciones de los mismos dentro de los 5 dias habiles subsiguientes. Declaro conocer las normas de la Ley I N 55, Digesto Juridico y Decreto N 1290/90, Estatuto y Codigo de Etica, y toda otra disposicion o resolucion que se comunique a traves de la pagina. <span className="underline font-semibold">www.cokifimi.org</span>
            </p>

            <div className="grid grid-cols-1 gap-y-0 mt-0 max-w-[640px] mx-auto w-full">
              {page1Fields.map(renderField)}
            </div>
          </div>

          <div className="flex items-center justify-between text-[8px] text-gray-400 font-mono mt-6 pt-2 border-t border-gray-100">
            <span>COKIFIMI DECLARACION JURADA EN LINEA</span>
            <span>PAGINA 1 DE 2</span>
          </div>
        </section>

        <section
          className="print-only-page bg-white p-4 md:p-6 shadow-xl border border-gray-200 rounded-[28px] mx-auto w-full max-w-[800px] aspect-[1/1.414] print:shadow-none print:border-none print:p-0 print:rounded-none print:m-0 print:max-w-none print:w-full print:aspect-auto flex flex-col justify-between"
          id="print-page-2"
        >
          <div className="pt-0 w-full">
            {renderHeader()}

            <div className="grid grid-cols-1 gap-y-0 mt-1 max-w-[640px] mx-auto w-full">
              {page2Fields.map(renderField)}
            </div>

            <div className="flex flex-col items-center justify-center py-4 my-1 flex-1">
              <div className="w-[210px] h-[280px] border border-gray-300 bg-gray-50 flex flex-col items-center justify-center shadow-sm relative overflow-hidden rounded-md">
                {data.fotoUrl ? (
                  <img
                    src={data.fotoUrl}
                    alt="Foto carnet"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="text-xs font-extrabold text-gray-400 text-center uppercase p-4 leading-tight">
                    Sin fotografia de carnet
                  </div>
                )}
              </div>
            </div>
          </div>

          <div>
            <div className="grid grid-cols-2 gap-8 border-t border-gray-200 pt-4 mt-3">
              <div className="flex flex-col justify-end text-center">
                <span className="font-sans text-base font-bold text-gray-900 pb-0.5">
                  {formatDate(data.fechaPresentacion)}
                </span>
                <span className="text-[10.5px] font-extrabold text-gray-500 uppercase tracking-wider">
                  Fecha de presentacion
                </span>
              </div>

              <div className="flex flex-col items-center text-center justify-end">
                <div className="w-full max-w-[180px] border-b border-gray-300 h-10 mb-2"></div>
                <span className="font-sans text-base font-bold text-gray-900 uppercase">
                  {data.apellido} {data.nombres}
                </span>
                <span className="text-[10.5px] font-extrabold text-gray-500 uppercase tracking-wider">
                  Matricula N. {data.matricula}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[8px] text-gray-400 font-mono mt-4 pt-2 border-t border-gray-100">
              <span>COKIFIMI DECLARACION JURADA EN LINEA</span>
              <span>PAGINA 2 DE 2</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
