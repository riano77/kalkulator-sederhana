/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

interface DisplayProps {
  expression: string;
  value: string;
}

export default function Display({ expression, value }: DisplayProps) {
  return (
    <div id="calculator-display" className="flex flex-col items-end justify-end p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl mb-4 h-32 shadow-inner overflow-hidden">
      <div id="expression-line" className="text-slate-400 text-sm font-mono truncate w-full text-right h-6">
        {expression}
      </div>
      <motion.div
        key={value}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        id="value-line"
        className="text-4xl font-semibold text-slate-800 dark:text-slate-100 font-sans truncate w-full text-right"
      >
        {value || '0'}
      </motion.div>
    </div>
  );
}
