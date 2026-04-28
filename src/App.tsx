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
import { Calculator, Beaker, Clock, Repeat, Settings, History as HistoryIcon } from 'lucide-react';
import Display from './components/Display';
import Keypad from './components/Keypad';
import ScientificKeypad from './components/ScientificKeypad';
import History from './components/History';
import UnitConverter from './components/UnitConverter';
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
      // We'll use Function constructor but sanitize input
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
            <Display expression={expression} value={value} />
            <div className="flex-1 overflow-y-auto">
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
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl shadow-indigo-200 dark:shadow-none border-8 border-slate-100 dark:border-slate-800 h-[800px] flex flex-col overflow-hidden relative">
        
        {/* Status Bar Mock */}
        <div className="px-8 pt-6 pb-2 flex justify-between items-center text-slate-400">
          <span className="text-sm font-bold">9:41</span>
          <div className="flex gap-2">
            <div className="w-4 h-4 rounded-full bg-slate-200 dark:bg-slate-700" />
            <div className="w-4 h-4 rounded-full bg-slate-200 dark:bg-slate-700" />
            <div className="w-4 h-2 rounded bg-slate-200 dark:bg-slate-700 mt-1" />
          </div>
        </div>

        {/* Header/Tabs */}
        <header className="px-8 pb-4 pt-2">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter">
              Kalku<span className="text-indigo-600">Smart</span>
            </h1>
            <button className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-400 hover:text-indigo-500 transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Main Viewport */}
        <main className="flex-1 px-6 pb-8 overflow-hidden">
          <AnimatePresence mode="wait">
            {renderContent()}
          </AnimatePresence>
        </main>

        {/* Navigation Bar */}
        <nav className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 px-6 py-4">
          <div className="flex items-center justify-around">
            {[
              { id: AppMode.CALCULATOR, icon: Calculator, label: 'Dasar' },
              { id: AppMode.SCIENTIFIC, icon: Beaker, label: 'Ilmiah' },
              { id: AppMode.CONVERTER, icon: Repeat, label: 'Konversi' },
              { id: AppMode.HISTORY, icon: HistoryIcon, label: 'Riwayat' }
            ].map((tab) => (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                onClick={() => setMode(tab.id as AppMode)}
                className={`flex flex-col items-center gap-1 group transition-all ${
                  mode === tab.id ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <div className={`p-2 rounded-xl transition-all ${
                  mode === tab.id ? 'bg-indigo-50 dark:bg-indigo-900/30' : 'group-hover:bg-slate-100 dark:group-hover:bg-slate-800'
                }`}>
                  <tab.icon className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest">{tab.label}</span>
              </button>
            ))}
          </div>
          {/* Home Indicator */}
          <div className="w-32 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full mx-auto mt-6" />
        </nav>
      </div>
      
      {/* Attribution / Specs for user */}
      <div className="fixed bottom-4 left-0 right-0 text-center pointer-events-none hidden lg:block">
        <p className="text-slate-300 text-xs font-mono uppercase tracking-[0.3em]">
          Designed for Productivity • Built by KalkuSmart Engine
        </p>
      </div>
    </div>
  );
}

