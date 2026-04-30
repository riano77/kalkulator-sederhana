/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Mic, MicOff } from 'lucide-react';
import { useState } from 'react';

interface DisplayProps {
  expression: string;
  value: string;
  onVoiceInput?: (text: string) => void;
}

export default function Display({ expression, value, onVoiceInput }: DisplayProps) {
  const [isListening, setIsListening] = useState(false);

  const startListening = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Browser anda tidak mendukung pengenalan suara.');
      return;
    }

    // @ts-ignore
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.lang = 'id-ID';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      if (onVoiceInput) onVoiceInput(transcript);
    };

    recognition.start();
  };

  return (
    <div id="calculator-display" className="relative flex flex-col items-end justify-end p-6 bg-slate-50 dark:bg-slate-900 rounded-3xl mb-4 h-40 shadow-inner overflow-hidden border border-slate-100 dark:border-slate-800">
      <button
        onClick={startListening}
        className={`absolute top-4 left-4 p-3 rounded-full transition-all ${
          isListening 
          ? 'bg-red-500 text-white animate-pulse shadow-lg ring-4 ring-red-100' 
          : 'bg-white dark:bg-slate-800 text-slate-400 hover:text-indigo-600 shadow-sm'
        }`}
      >
        {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
      </button>

      <div id="expression-line" className="text-slate-400 text-sm font-mono truncate w-full text-right h-6 pr-2">
        {expression}
      </div>
      <motion.div
        key={value}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        id="value-line"
        className="text-5xl font-semibold text-slate-800 dark:text-slate-100 font-sans truncate w-full text-right"
      >
        {value || '0'}
      </motion.div>
    </div>
  );
}
