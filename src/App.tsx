/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calculator, Beaker, Clock, Repeat, Settings, History as HistoryIcon, BrainCircuit, Users } from 'lucide-react';
import Display from './components/Display';
import Keypad from './components/Keypad';
import ScientificKeypad from './components/ScientificKeypad';
import History from './components/History';
import UnitConverter from './components/UnitConverter';
import AISolver from './components/AISolver';
import BillSplitter from './components/BillSplitter';
import { AppMode, CalculationResult } from './types';

export default function App() {
  const [mode, setMode] = useState<AppMode>(AppMode.CALCULATOR);
  const [expression, setExpression] = useState<string>('');
  const [value, setValue] = useState<string>('');
  const [history, setHistory] = useState<CalculationResult[]>([]);
  const [isNewCalculation, setIsNewCalculation] = useState<boolean>(true);

  const handleDigit = useCallback((digit: string) => {
    if (isNewCalculation) {
      setValue(digit === '.' ? '0.' : digit);
      setIsNewCalculation(false);
    } else {
      if (digit === '.' && value.includes('.')) return;
      setValue(prev => prev + digit);
    }
  }, [isNewCalculation, value]);

  const handleOperator = useCallback((op: string) => {
    setExpression(prev => prev + ' ' + (value || '0') + ' ' + op);
    setValue('');
    setIsNewCalculation(true);
  }, [value]);

  const handleClear = useCallback(() => {
    setExpression('');
    setValue('');
    setIsNewCalculation(true);
  }, []);

  const handleDelete = useCallback(() => {
    if (value.length > 0) {
      setValue(prev => prev.slice(0, -1));
    }
  }, [value]);

  const handleVoiceInput = (text: string) => {
    // Simple voice parsing logic: "tambah", "kurang", "kali", "bagi"
    let processed = text.toLowerCase()
      .replace(/tambah/g, '+')
      .replace(/kurang/g, '-')
      .replace(/kali/g, '*')
      .replace(/bagi/g, '/')
      .replace(/sama dengan/g, '=')
      .replace(/[^0-9.\-+\/*=]/g, '');

    if (processed.includes('=')) {
      const parts = processed.split('=');
      // For now, just try to evaluate what we have
      setExpression(parts[0]);
      handleEqual();
    } else {
      setValue(prev => prev + processed);
      setIsNewCalculation(false);
    }
  };

  const evaluateScientific = (fn: string) => {
    const num = parseFloat(value || '0');
    let res = 0;
    switch (fn) {
      case 'sin': res = Math.sin(num); break;
      case 'cos': res = Math.cos(num); break;
      case 'tan': res = Math.tan(num); break;
      case 'sqrt': res = Math.sqrt(num); break;
      case 'log': res = Math.log10(num); break;
      case 'ln': res = Math.log(num); break;
      case 'pi': setValue(Math.PI.toString()); return;
      case 'e': setValue(Math.E.toString()); return;
    }
    setValue(res.toString());
    setIsNewCalculation(true);
  };

  const handleEqual = useCallback(() => {
    try {
      const fullExpression = (expression + ' ' + (value || '0')).trim();
      if (!fullExpression) return;

      // Safe evaluation for basic arithmetic
      const sanitized = fullExpression.replace(/[^0-9.\-+*/%()]/g, '');
      const resultValue = new Function(`return ${sanitized}`)();
      
      const resultStr = resultValue.toString();
      const newEntry: CalculationResult = {
        id: Date.now().toString(),
        expression: fullExpression,
        result: resultStr,
        timestamp: Date.now(),
      };

      setHistory(prev => [newEntry, ...prev]);
      setValue(resultStr);
      setExpression('');
      setIsNewCalculation(true);
    } catch (e) {
      setValue('Error');
      setIsNewCalculation(true);
    }
  }, [expression, value]);

  const handleHistorySelect = (item: CalculationResult) => {
    setValue(item.result);
    setExpression('');
    setIsNewCalculation(true);
    setMode(AppMode.CALCULATOR);
  };

  const clearHistory = () => setHistory([]);

  const renderContent = () => {
    switch (mode) {
      case AppMode.CALCULATOR:
      case AppMode.SCIENTIFIC:
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col h-full"
          >
            <Display expression={expression} value={value} onVoiceInput={handleVoiceInput} />
            <div className="flex-1 overflow-y-auto custom-scrollbar">
              {mode === AppMode.SCIENTIFIC && <ScientificKeypad onFunction={evaluateScientific} />}
              <Keypad 
                onDigit={handleDigit} 
                onOperator={handleOperator} 
                onClear={handleClear} 
                onEqual={handleEqual}
                onDelete={handleDelete}
              />
            </div>
          </motion.div>
        );
      case AppMode.CONVERTER:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="h-full"
          >
            <UnitConverter />
          </motion.div>
        );
      case AppMode.AI_SOLVER:
        return (
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            className="h-full"
          >
            <AISolver />
          </motion.div>
        );
      case AppMode.BILL_SPLITTER:
        return (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="h-full"
          >
            <BillSplitter />
          </motion.div>
        );
      case AppMode.HISTORY:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="h-full"
          >
            <History history={history} onClear={clearHistory} onSelect={handleHistorySelect} />
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans flex items-center justify-center p-4">
      {/* Mobile-like Container */}
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-[3rem] shadow-2xl shadow-indigo-100 dark:shadow-none border-8 border-slate-100 dark:border-slate-800 h-[850px] flex flex-col overflow-hidden relative">
        
        {/* Status Bar */}
        <div className="px-10 pt-8 pb-4 flex justify-between items-center">
          <div className="bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">
            <span className="text-xs font-black text-slate-500">9:41</span>
          </div>
          <div className="flex gap-1.5 items-center">
            <div className="w-4 h-2.5 rounded-sm border border-slate-300 dark:border-slate-600 relative">
              <div className="absolute left-0 top-0 bottom-0 bg-slate-400 dark:bg-slate-500 w-3" />
            </div>
          </div>
        </div>

        {/* Header */}
        <header className="px-10 pb-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">
              Kalku<span className="text-indigo-600">Smart</span>
            </h1>
            <div className="flex gap-2">
               <button 
                 onClick={() => setMode(AppMode.HISTORY)}
                 className={`p-3 rounded-2xl transition-all ${mode === AppMode.HISTORY ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}
               >
                 <HistoryIcon className="w-5 h-5" />
               </button>
            </div>
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 px-8 pb-4 overflow-hidden">
          <AnimatePresence mode="wait">
            {renderContent()}
          </AnimatePresence>
        </main>

        {/* Navigation Bar */}
        <nav className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-t border-slate-100 dark:border-slate-800 px-4 py-4 mt-auto">
          <div className="grid grid-cols-5 gap-1">
            {[
              { id: AppMode.CALCULATOR, icon: Calculator, label: 'Biasa' },
              { id: AppMode.SCIENTIFIC, icon: Beaker, label: 'Sains' },
              { id: AppMode.AI_SOLVER, icon: BrainCircuit, label: 'Smart AI' },
              { id: AppMode.BILL_SPLITTER, icon: Users, label: 'Split' },
              { id: AppMode.CONVERTER, icon: Repeat, label: 'Konversi' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setMode(tab.id as AppMode)}
                className={`flex flex-col items-center gap-1.5 transition-all py-1 ${
                  mode === tab.id ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <div className={`p-2.5 rounded-2xl transition-all ${
                  mode === tab.id ? 'bg-indigo-50 dark:bg-indigo-900/30' : ''
                }`}>
                  <tab.icon className="w-6 h-6" />
                </div>
                <span className="text-[9px] font-black uppercase tracking-tighter">{tab.label}</span>
              </button>
            ))}
          </div>
          {/* Home Indicator */}
          <div className="w-32 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full mx-auto mt-6" />
        </nav>
      </div>
    </div>
  );
}

