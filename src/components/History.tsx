/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { CalculationResult } from '../types';
import { Clock, Trash2, ChevronRight } from 'lucide-react';

interface HistoryProps {
  history: CalculationResult[];
  onClear: () => void;
  onSelect: (item: CalculationResult) => void;
}

export default function History({ history, onClear, onSelect }: HistoryProps) {
  return (
    <div id="history-container" className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-4 px-2">
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <Clock className="w-5 h-5 text-indigo-500" />
          Riwayat Perhitungan
        </h3>
        {history.length > 0 && (
          <button
            id="clear-history-btn"
            onClick={onClear}
            className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors"
            title="Hapus Semua"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-1 custom-scrollbar">
        <AnimatePresence initial={false}>
          {history.length === 0 ? (
            <div className="text-center py-12 text-slate-400 italic">
              Belum ada riwayat perhitungan.
            </div>
          ) : (
            history.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                onClick={() => onSelect(item)}
                className="group flex items-center justify-between p-4 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl cursor-pointer hover:border-indigo-200 dark:hover:border-indigo-900 transition-all shadow-sm active:scale-[0.98]"
              >
                <div className="flex flex-col flex-1 overflow-hidden">
                  <span className="text-xs text-slate-400 font-mono truncate">{item.expression}</span>
                  <span className="text-xl font-bold text-slate-800 dark:text-slate-100 truncate">= {item.result}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-400 transition-colors ml-2" />
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
