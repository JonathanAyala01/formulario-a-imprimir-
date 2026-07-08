import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  FileText, 
  Settings, 
  ChevronRight, 
  Award,
  Sparkles,
  RotateCcw
} from 'lucide-react';
import { DeclarationData, INITIAL_DECLARATION, MOCK_RONNY_MISHEL } from './types';
import CoKiFiMiLogo from './components/CoKiFiMiLogo';
import FormWizard from './components/FormWizard';
import DeclarationPreview from './components/DeclarationPreview';

export default function App() {
  const [screen, setScreen] = useState<'form' | 'preview'>('form');
  const [currentDeclaration, setCurrentDeclaration] = useState<DeclarationData>(INITIAL_DECLARATION);
  const [resetKey, setResetKey] = useState(0);

  // Load current declaration draft from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('cokifimi_current_draft');
    if (stored) {
      try {
        setCurrentDeclaration(JSON.parse(stored));
      } catch (e) {
        console.error('Error loading draft from storage', e);
        setCurrentDeclaration({ ...INITIAL_DECLARATION, id: 'dec_' + Date.now() });
      }
    } else {
      // Default to empty form fields so they can start fresh
      setCurrentDeclaration({ ...INITIAL_DECLARATION, id: 'dec_' + Date.now() });
    }
  }, []);

  // Actions
  const handleSaveFromWizard = (savedData: DeclarationData) => {
    setCurrentDeclaration(savedData);
    localStorage.setItem('cokifimi_current_draft', JSON.stringify(savedData));
    setScreen('preview');
  };

  const handleReset = () => {
    if (window.confirm('¿Está seguro de que desea limpiar todos los campos del formulario? Esta acción borrará los datos cargados actualmente.')) {
      const resetData = {
        ...INITIAL_DECLARATION,
        id: 'dec_' + Date.now(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setCurrentDeclaration(resetData);
      localStorage.setItem('cokifimi_current_draft', JSON.stringify(resetData));
      setResetKey(prev => prev + 1);
      setScreen('form');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col justify-between print:bg-white print:min-h-0">
      
      {/* Navigation bar (HIDDEN IN PRINT) */}
      <nav className="bg-white border-b border-gray-200/80 sticky top-0 z-50 shadow-sm px-4 py-3.5 md:px-8 print:hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setScreen('form')}>
            <CoKiFiMiLogo size={50} />
            <div className="hidden sm:block text-left">
              <h1 className="font-sans font-extrabold text-[#0F5A3E] text-xs uppercase tracking-wide leading-tight">
                Colegio de Kinesiólogos y Fisioterapeutas
              </h1>
              <p className="text-[10px] text-gray-500 font-mono">DECLARACIÓN JURADA DIGITAL DE MATRÍCULA</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {screen === 'preview' && (
              <button
                onClick={() => setScreen('form')}
                className="text-xs font-bold text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-xl transition-all"
              >
                Modificar Datos
              </button>
            )}
            <button
              onClick={handleReset}
              className="bg-white hover:bg-red-50 text-red-600 border border-red-200 text-xs font-bold px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 shadow-sm"
              title="Limpiar y comenzar nuevo formulario"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Limpiar Formulario
            </button>
          </div>
        </div>
      </nav>

      {/* Main app body */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 py-8 md:px-8 print:p-0 print:m-0 print:max-w-none">
        <AnimatePresence mode="wait">
          {screen === 'form' && (
            <motion.div
              key={`form-${resetKey}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
            >
              <FormWizard
                initialData={currentDeclaration}
                onSave={handleSaveFromWizard}
                onCancel={handleReset}
              />
            </motion.div>
          )}

          {screen === 'preview' && (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
            >
              <DeclarationPreview
                data={currentDeclaration}
                onEdit={() => setScreen('form')}
                onBack={() => setScreen('form')}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer (HIDDEN IN PRINT) */}
      <footer className="bg-white border-t border-gray-200/80 py-6 px-4 text-center text-xs text-gray-500 font-mono print:hidden mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Colegio de Kinesiólogos y Fisioterapeutas de Misiones. Todos los derechos reservados.</p>
          <div className="flex items-center gap-1 text-[#0F5A3E] font-bold font-sans">
            <Award className="w-4 h-4" />
            <span>Sistema Oficial de Declaración Jurada Provincial</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
