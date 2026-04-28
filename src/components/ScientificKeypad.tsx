/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

interface ScientificKeypadProps {
  onFunction: (fn: string) => void;
}

export default function ScientificKeypad({ onFunction }: ScientificKeypadProps) {
  const functions = [
    { label: 'sin', id: 'btn-sin' },
    { label: 'cos', id: 'btn-cos' },
    { label: 'tan', id: 'btn-tan' },
    { label: '√', id: 'btn-sqrt', value: 'sqrt' },
    { label: 'log', id: 'btn-log' },
    { label: 'ln', id: 'btn-ln' },
    { label: 'π', id: 'btn-pi', value: 'pi' },
    { label: 'e', id: 'btn-e', value: 'e' },
    { label: '^', id: 'btn-pow', value: '^' },
    { label: '(', id: 'btn-open-paren' },
    { label: ')', id: 'btn-close-paren' },
    { label: 'mod', id: 'btn-mod-sci', value: '%' },
  ];

  return (
    <div id="scientific-keypad" className="grid grid-cols-4 gap-2 p-1 mb-4">
      {functions.map((fn) => (
        <motion.button
          key={fn.id}
          id={fn.id}
          whileTap={{ scale: 0.95 }}
          onClick={() => onFunction(fn.value || fn.label)}
          className="h-12 bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center justify-center rounded-xl text-sm font-semibold transition-all"
        >
          {fn.label}
        </motion.button>
      ))}
    </div>
  );
}
