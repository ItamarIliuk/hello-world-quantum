/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  RotateCcw, 
  Play, 
  Info, 
  Cpu, 
  Activity,
  ChevronRight,
  Terminal,
  Layers
} from 'lucide-react';
import { QuantumSimulator } from './lib/QuantumSimulator';

// Types for our circuit steps
type Step = {
  id: string;
  name: string;
  description: string;
  action: (sim: QuantumSimulator) => void;
  math?: string;
};

const CIRCUIT_STEPS: Step[] = [
  {
    id: 'init',
    name: 'Inicialização',
    description: 'Começamos com dois qubits no estado fundamental |00>.',
    action: (sim) => sim.reset(),
    math: '|00\\rangle'
  },
  {
    id: 'hadamard',
    name: 'Porta Hadamard (H)',
    description: 'Aplicamos a porta H no Qubit 0 para criar superposição.',
    action: (sim) => sim.applyH(0),
    math: 'H|0\\rangle = \\frac{1}{\\sqrt{2}}(|0\\rangle + |1\\rangle)'
  },
  {
    id: 'cnot',
    name: 'Porta CNOT',
    description: 'O Qubit 0 controla o Qubit 1. Se Q0 for 1, Q1 inverte.',
    action: (sim) => sim.applyCNOT(),
    math: 'CNOT(|10\\rangle) = |11\\rangle'
  }
];

export default function App() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [probabilities, setProbabilities] = useState<number[]>([1, 0, 0, 0]);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  const simulator = useMemo(() => new QuantumSimulator(), []);

  const runToStep = (index: number) => {
    simulator.reset();
    for (let i = 0; i <= index; i++) {
      CIRCUIT_STEPS[i].action(simulator);
    }
    setProbabilities(simulator.getProbabilities());
    setCurrentStepIndex(index);
  };

  const nextStep = () => {
    if (currentStepIndex < CIRCUIT_STEPS.length - 1) {
      runToStep(currentStepIndex + 1);
    } else {
      runToStep(0);
    }
  };

  const reset = () => {
    runToStep(0);
    setIsAutoPlaying(false);
  };

  useEffect(() => {
    let interval: any;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentStepIndex(prev => {
          const next = (prev + 1) % CIRCUIT_STEPS.length;
          runToStep(next);
          return next;
        });
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const currentStep = CIRCUIT_STEPS[currentStepIndex];

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#E2E2E2] font-sans selection:bg-emerald-500/30">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/40 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.4)]">
              <Cpu className="w-5 h-5 text-black" />
            </div>
            <h1 className="text-lg font-semibold tracking-tight">Quantum Hello World</h1>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono text-white/40 uppercase tracking-widest">
            <span className="flex items-center gap-2">
              <Activity className="w-3 h-3 text-emerald-500" />
              Simulador Ativo
            </span>
            <span className="w-px h-4 bg-white/10" />
            <span>v1.0.4-beta</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Circuit & Controls */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Circuit Visualization Card */}
          <section className="bg-white/[0.03] border border-white/10 rounded-2xl p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Layers className="w-24 h-24" />
            </div>
            
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-xl font-medium mb-1">Circuito Quântico</h2>
                <p className="text-sm text-white/50">Visualização das portas lógicas e estados.</p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                  className={`p-2 rounded-lg transition-colors ${isAutoPlaying ? 'bg-emerald-500 text-black' : 'bg-white/5 hover:bg-white/10 text-white/70'}`}
                  title={isAutoPlaying ? "Pausar" : "Auto-play"}
                >
                  <Play className={`w-5 h-5 ${isAutoPlaying ? 'fill-current' : ''}`} />
                </button>
                <button 
                  onClick={reset}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 transition-colors"
                  title="Resetar"
                >
                  <RotateCcw className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* The "Wires" */}
            <div className="space-y-16 relative py-4">
              {[0, 1].map(q => (
                <div key={q} className="relative flex items-center h-12">
                  <div className="absolute left-0 -translate-x-full pr-4 text-xs font-mono text-white/30">
                    Q{q}
                  </div>
                  <div className="w-full h-px bg-white/10 relative">
                    {/* Active wire glow */}
                    <motion.div 
                      className="absolute inset-0 bg-emerald-500/20 blur-sm"
                      animate={{ opacity: [0.2, 0.5, 0.2] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </div>
                </div>
              ))}

              {/* Gates Overlay */}
              <div className="absolute inset-0 flex items-center justify-around px-12">
                {CIRCUIT_STEPS.map((step, idx) => (
                  <motion.div
                    key={step.id}
                    className="relative flex flex-col items-center"
                    initial={false}
                    animate={{ 
                      scale: currentStepIndex === idx ? 1.1 : 1,
                      opacity: currentStepIndex >= idx ? 1 : 0.3
                    }}
                  >
                    {step.id === 'hadamard' && (
                      <div className="w-12 h-12 bg-emerald-500 text-black rounded-md flex items-center justify-center font-bold shadow-[0_0_20px_rgba(16,185,129,0.3)] z-10">
                        H
                      </div>
                    )}
                    {step.id === 'cnot' && (
                      <div className="relative h-28 flex flex-col items-center justify-between z-10">
                        <div className="w-4 h-4 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                        <div className="w-px h-full bg-emerald-500/50" />
                        <div className="w-8 h-8 border-2 border-emerald-500 rounded-full flex items-center justify-center bg-[#0A0A0B]">
                          <div className="w-4 h-px bg-emerald-500 absolute" />
                          <div className="w-px h-4 bg-emerald-500 absolute" />
                        </div>
                      </div>
                    )}
                    {step.id === 'init' && (
                      <div className="w-12 h-12 border border-white/20 rounded-md flex items-center justify-center text-white/40 text-xs font-mono">
                        |0⟩
                      </div>
                    )}
                    
                    <div className="absolute -bottom-8 whitespace-nowrap text-[10px] font-mono uppercase tracking-tighter text-white/40">
                      {step.name}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Step Detail Card */}
          <AnimatePresence mode="wait">
            <motion.section 
              key={currentStep.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white/[0.03] border border-white/10 rounded-2xl p-8"
            >
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0">
                  <Info className="w-6 h-6 text-emerald-500" />
                </div>
                <div className="space-y-4 flex-1">
                  <div>
                    <h3 className="text-lg font-medium text-white">{currentStep.name}</h3>
                    <p className="text-white/60 leading-relaxed mt-1">
                      {currentStep.description}
                    </p>
                  </div>
                  
                  {currentStep.math && (
                    <div className="bg-black/40 rounded-lg p-4 font-mono text-sm text-emerald-400/80 border border-white/5">
                      <span className="text-white/30 mr-2">MATEMÁTICA:</span>
                      {currentStep.math}
                    </div>
                  )}

                  <button 
                    onClick={nextStep}
                    className="flex items-center gap-2 text-emerald-500 font-medium hover:gap-3 transition-all group"
                  >
                    {currentStepIndex === CIRCUIT_STEPS.length - 1 ? 'Reiniciar Ciclo' : 'Próximo Passo'}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.section>
          </AnimatePresence>

        </div>

        {/* Right Column: Results & State */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Probability Distribution */}
          <section className="bg-white/[0.03] border border-white/10 rounded-2xl p-8">
            <div className="flex items-center gap-2 mb-8">
              <Activity className="w-5 h-5 text-emerald-500" />
              <h2 className="text-lg font-medium">Distribuição de Probabilidade</h2>
            </div>

            <div className="space-y-6">
              {['|00⟩', '|01⟩', '|10⟩', '|11⟩'].map((label, i) => (
                <div key={label} className="space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-white/40">{label}</span>
                    <span className="text-emerald-500">{(probabilities[i] * 100).toFixed(0)}%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                      initial={{ width: 0 }}
                      animate={{ width: `${probabilities[i] * 100}%` }}
                      transition={{ type: 'spring', bounce: 0, duration: 0.8 }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/5">
              <p className="text-xs text-white/40 leading-relaxed italic">
                * No estado de Bell final, observamos 50% de chance para |00⟩ e 50% para |11⟩. 
                Isso prova o emaranhamento: os qubits nunca estão em estados opostos.
              </p>
            </div>
          </section>

          {/* Terminal / Console */}
          <section className="bg-black border border-white/10 rounded-2xl overflow-hidden">
            <div className="bg-white/5 px-4 py-2 flex items-center gap-2 border-b border-white/10">
              <Terminal className="w-3 h-3 text-white/40" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-white/40">Quantum Console</span>
            </div>
            <div className="p-6 font-mono text-xs space-y-2 max-h-[200px] overflow-y-auto custom-scrollbar">
              <div className="text-emerald-500/60">[{new Date().toLocaleTimeString()}] System initialized.</div>
              <div className="text-white/40">[{new Date().toLocaleTimeString()}] Qubits allocated: Q0, Q1</div>
              <div className="text-white/40">[{new Date().toLocaleTimeString()}] Backend: local_simulator_v1</div>
              {CIRCUIT_STEPS.slice(0, currentStepIndex + 1).map((step, i) => (
                <div key={i} className="text-white/80">
                  <span className="text-emerald-500/40">➜</span> Executing: {step.name}
                </div>
              ))}
              <motion.div 
                animate={{ opacity: [0, 1] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="w-2 h-4 bg-emerald-500 inline-block align-middle ml-1"
              />
            </div>
          </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-white/5 mt-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
              <Zap className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <p className="text-sm font-medium">Computação Quântica 101</p>
              <p className="text-xs text-white/40">Demonstração de Superposição e Emaranhamento.</p>
            </div>
          </div>
          <div className="text-[10px] font-mono text-white/20 uppercase tracking-[0.2em]">
            Built with React & Quantum Logic
          </div>
        </div>
      </footer>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </div>
  );
}
