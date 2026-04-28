/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Delete, Trash2 } from 'lucide-react';

interface KeypadProps {
  onDigit: (digit: string) => void;
  onOperator: (op: string) => void;
  onClear: () => void;
  onEqual: () => void;
  onDelete: () => void;
}

export default function Keypad({ onDigit, onOperator, onClear, onEqual, onDelete }: KeypadProps) {
  const buttons = [
    { label: 'C', action: onClear, className: 'bg-red-50 text-red-600 hover:bg-red-100', id: 'btn-clear' },
    { label: <Delete className="w-6 h-6" />, action: onDelete, className: 'bg-slate-100 text-slate-600 hover:bg-slate-200', id: 'btn-delete' },
    { label: '%', action: () => onOperator('%'), className: 'bg-slate-100 text-slate-600 hover:bg-slate-200', id: 'btn-mod' },
    { label: '÷', action: () => onOperator('/'), className: 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100 font-bold text-2xl', id: 'btn-div' },
    
    { label: '7', action: () => onDigit('7'), className: 'bg-white text-slate-800 hover:bg-slate-50', id: 'btn-7' },
    { label: '8', action: () => onDigit('8'), className: 'bg-white text-slate-800 hover:bg-slate-50', id: 'btn-8' },
    { label: '9', action: () => onDigit('9'), className: 'bg-white text-slate-800 hover:bg-slate-50', id: 'btn-9' },
    { label: '×', action: () => onOperator('*'), className: 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100 font-bold text-2xl', id: 'btn-mul' },
    
    { label: '4', action: () => onDigit('4'), className: 'bg-white text-slate-800 hover:bg-slate-50', id: 'btn-4' },
    { label: '5', action: () => onDigit('5'), className: 'bg-white text-slate-800 hover:bg-slate-50', id: 'btn-5' },
    { label: '6', action: () => onDigit('6'), className: 'bg-white text-slate-800 hover:bg-slate-50', id: 'btn-6' },
    { label: '−', action: () => onOperator('-'), className: 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100 font-bold text-2xl', id: 'btn-sub' },
    
    { label: '1', action: () => onDigit('1'), className: 'bg-white text-slate-800 hover:bg-slate-50', id: 'btn-1' },
    { label: '2', action: () => onDigit('2'), className: 'bg-white text-slate-800 hover:bg-slate-50', id: 'btn-2' },
    { label: '3', action: () => onDigit('3'), className: 'bg-white text-slate-800 hover:bg-slate-50', id: 'btn-3' },
    { label: '+', action: () => onOperator('+'), className: 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100 font-bold text-2xl', id: 'btn-add' },
    
    { label: '0', action: () => onDigit('0'), className: 'bg-white text-slate-800 hover:bg-slate-50 col-span-2', id: 'btn-0' },
    { label: '.', action: () => onDigit('.'), className: 'bg-white text-slate-800 hover:bg-slate-50 font-bold', id: 'btn-dot' },
    { label: '=', action: onEqual, className: 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md', id: 'btn-equal' },
  ];

  return (
    <div id="calculator-keypad" className="grid grid-cols-4 gap-3 p-1">
      {buttons.map((btn) => (
        <motion.button
          key={btn.id}
          id={btn.id}
          whileTap={{ scale: 0.95 }}
          onClick={btn.action}
          className={`
            ${btn.className} 
            h-16 flex items-center justify-center rounded-2xl text-xl 
            transition-all duration-200 font-medium cursor-pointer
          `}
        >
          {btn.label}
        </motion.button>
      ))}
    </div>
  );
}
