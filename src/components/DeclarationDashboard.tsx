import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  FileText, 
  Printer, 
  Edit, 
  Trash2, 
  Copy, 
  ShieldCheck, 
  Calendar,
  AlertTriangle,
  FileCheck,
  User
} from 'lucide-react';
import { DeclarationData } from '../types';

interface DeclarationDashboardProps {
  declarations: DeclarationData[];
  onSelect: (data: DeclarationData) => void;
  onEdit: (data: DeclarationData) => void;
  onDelete: (id: string) => void;
  onDuplicate: (data: DeclarationData) => void;
  onCreateNew: () => void;
}

export default function DeclarationDashboard({
  declarations,
  onSelect,
  onEdit,
  onDelete,
  onDuplicate,
  onCreateNew
}: DeclarationDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');

  // Filter declarations based on search
  const filtered = declarations.filter(dec => {
    const query = searchTerm.toLowerCase();
    return (
      dec.apellido.toLowerCase().includes(query) ||
      dec.nombres.toLowerCase().includes(query) ||
      dec.matricula.includes(query) ||
      dec.dni.includes(query) ||
      dec.ciudadNacimiento.toLowerCase().includes(query)
    );
  });

  // Calculate some analytics
  const total = declarations.length;
  const expiredCount = declarations.filter(dec => {
    if (!dec.fechaVencimiento) return false;
    const expDate = new Date(dec.fechaVencimiento);
    return expDate < new Date();
  }).length;

  return (
    <div className="space-y-6" id="dashboard-container">
      {/* Banner / Hero Section */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-950 text-white p-6 md:p-8 rounded-2xl shadow-lg relative overflow-hidden">
        {/* Background decorative path representing waves/mountains */}
        <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-y-12 translate-x-12 scale-125">
          <svg width="400" height="400" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 80 Q 25 50, 50 80 T 100 80" stroke="currentColor" strokeWidth="8" fill="none" />
            <path d="M0 60 Q 25 30, 50 60 T 100 60" stroke="currentColor" strokeWidth="4" fill="none" />
          </svg>
        </div>

        <div className="max-w-2xl space-y-3 relative z-10">
          <span className="bg-blue-500/10 text-blue-300 text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full border border-blue-500/20">
            CoKiFiMi Misiones
          </span>
          <h2 className="text-2xl md:text-3xl font-black tracking-tight leading-tight">
            Gestor de Declaraciones Juradas Digitales
          </h2>
          <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
            Completa de manera ágil tu actualización de datos personales y profesionales para el Colegio de Kinesiólogos y Fisioterapeutas de Misiones. Genera y descarga el documento listo para su firma y entrega oficial.
          </p>
          <div className="pt-3">
            <button
              onClick={onCreateNew}
              className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow transition-transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
              id="btn-create-declaration"
            >
              <Plus className="w-4 h-4 text-white" />
              Nueva Declaración Jurada
            </button>
          </div>
        </div>
      </div>

      {/* Analytics widgets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-800">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Total Registradas</p>
            <p className="text-xl font-extrabold text-slate-900 mt-0.5">{total}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-800">
            <FileCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Vigencia Normal</p>
            <p className="text-xl font-extrabold text-slate-900 mt-0.5">{total - expiredCount}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center text-amber-800">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Vencidas / Expiradas</p>
            <p className="text-xl font-extrabold text-amber-700 mt-0.5">{expiredCount}</p>
          </div>
        </div>
      </div>

      {/* Search and List Header */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-2">
        <div className="w-full md:max-w-md relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar por Apellido, Nombre, Matrícula o DNI..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
          />
        </div>
        <p className="text-xs text-gray-500 font-medium">
          Mostrando {filtered.length} de {total} declaraciones guardadas
        </p>
      </div>

      {/* Grid of Declarations */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(dec => {
            const isExpired = dec.fechaVencimiento ? new Date(dec.fechaVencimiento) < new Date() : false;

            return (
              <div 
                key={dec.id} 
                className="bg-white rounded-xl border border-slate-200 hover:border-blue-300 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col justify-between group"
              >
                {/* Upper card header accent */}
                <div className="bg-gradient-to-r from-slate-50 to-blue-50/20 px-5 py-4 border-b border-gray-150 flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <h3 className="font-bold text-gray-900 text-sm leading-tight uppercase">
                      {dec.apellido}, {dec.nombres}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="bg-blue-100 text-blue-800 text-[9px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wide">
                        M.P. {dec.matricula}
                      </span>
                      <span className="text-[10px] text-gray-400 font-mono">DNI {dec.dni || '—'}</span>
                    </div>
                  </div>
                  
                  {/* Avatar circular preview */}
                  <div className="w-11 h-11 rounded-full border border-gray-200 overflow-hidden bg-blue-50 shrink-0 flex items-center justify-center text-blue-600">
                    <User className="w-5 h-5" />
                  </div>
                </div>

                {/* Card middle info */}
                <div className="p-5 space-y-3.5 text-xs flex-1">
                  <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-gray-600">
                    <div>
                      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">Fecha Nacimiento</p>
                      <p className="font-medium text-gray-800 mt-0.5">{dec.fechaNacimiento ? new Date(dec.fechaNacimiento).toLocaleDateString('es-AR') : '—'}</p>
                    </div>
                    <div>
                      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">Localidad</p>
                      <p className="font-medium text-gray-800 mt-0.5 break-all">{dec.municipioLocalidad || '—'}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">Título</p>
                      <p className="font-medium text-gray-800 mt-0.5 line-clamp-1">{dec.tituloUniversitario || '—'}</p>
                    </div>
                  </div>

                  {/* Expiration warning badge */}
                  <div className={`flex items-center gap-2 p-2 rounded-xl border text-[10px] font-medium ${
                    isExpired 
                      ? 'bg-red-50 border-red-100 text-red-700' 
                      : 'bg-blue-50/50 border-blue-100/60 text-blue-800'
                  }`}>
                    {isExpired ? (
                      <>
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        <span>Expirado: {dec.fechaVencimiento ? new Date(dec.fechaVencimiento).toLocaleDateString('es-AR') : '—'}</span>
                      </>
                    ) : (
                      <>
                        <Calendar className="w-3.5 h-3.5 shrink-0" />
                        <span>Vence: {dec.fechaVencimiento ? new Date(dec.fechaVencimiento).toLocaleDateString('es-AR') : '—'}</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Card footer actions */}
                <div className="bg-gray-50/70 border-t border-gray-150 px-4 py-3 flex items-center justify-between">
                  <button
                    onClick={() => onDelete(dec.id)}
                    className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors focus:outline-none"
                    title="Eliminar registro"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="flex gap-2">
                    <button
                      onClick={() => onDuplicate(dec)}
                      className="p-1.5 text-gray-400 hover:text-blue-700 rounded-lg hover:bg-blue-50 transition-colors focus:outline-none"
                      title="Duplicar / Renovar"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                    
                    <button
                      onClick={() => onEdit(dec)}
                      className="p-1.5 text-gray-400 hover:text-amber-700 rounded-lg hover:bg-amber-50 transition-colors focus:outline-none"
                      title="Editar formulario"
                    >
                      <Edit className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => onSelect(dec)}
                      className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-[11px] px-3.5 py-1.5 rounded-lg transition-colors flex items-center gap-1 shadow-sm focus:outline-none"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      Imprimir / Descargar
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-150 p-12 text-center max-w-lg mx-auto shadow-sm space-y-4">
          <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center text-blue-800 mx-auto">
            <FileText className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-gray-900 text-base">No se encontraron declaraciones</h3>
            <p className="text-xs text-gray-500">
              {searchTerm 
                ? 'No hay registros que coincidan con los criterios de búsqueda. Intente con otro término.' 
                : 'Comience creando su primera declaración jurada para completar en línea.'}
            </p>
          </div>
          <div className="pt-2">
            {searchTerm ? (
              <button
                onClick={() => setSearchTerm('')}
                className="text-xs font-bold text-blue-800 hover:underline focus:outline-none"
              >
                Limpiar filtros de búsqueda
              </button>
            ) : (
              <button
                onClick={onCreateNew}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2 rounded-lg transition-colors inline-flex items-center gap-1.5 shadow"
              >
                <Plus className="w-3.5 h-3.5" />
                Crear Declaración
              </button>
            )}
          </div>
        </div>
      )}

      {/* Privacy note */}
      <div className="bg-blue-50 border border-blue-100/70 rounded-2xl p-4 flex gap-3 text-blue-800 text-xs">
        <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5 text-blue-700" />
        <div>
          <h4 className="font-bold">Privacidad del Profesional Asegurada</h4>
          <p className="text-blue-700/90 leading-relaxed mt-0.5">
            Toda la información personal y títulos universitarios se almacena de forma segura y local en tu navegador. Los datos nunca son transmitidos a servidores externos, garantizando la total confidencialidad de tu matrícula médica provincial.
          </p>
        </div>
      </div>
    </div>
  );
}
