/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Send, Loader2, BrainCircuit } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import ReactMarkdown from 'react-markdown';

export default function AISolver() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const solveProblem = async () => {
    if (!prompt.trim()) return;
    
    setLoading(true);
    setResponse('');
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });
      const result = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `You are an expert math and logic solver for the app "KalkuSmart". 
                  Solve this math problem or logic query concisely but clearly. 
                  Use markdown for formatting. 
                  Keep the tone helpful and professional.
                  
                  Problem: ${prompt}`,
      });
      
      setResponse(result.text || 'Maaf, saya tidak dapat menemukan solusi untuk masalah ini.');
    } catch (error) {
      console.error('AI Error:', error);
      setResponse('Terjadi kesalahan saat menghubungi asisten AI. Pastikan kunci API sudah benar.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="ai-solver-container" className="flex flex-col h-full space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <div className="p-2 bg-indigo-100 dark:bg-indigo-900/40 rounded-lg text-indigo-600">
          <BrainCircuit className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-bold text-slate-800 dark:text-white">Smart AI Solver</h3>
          <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Powered by Gemini</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pr-1 custom-scrollbar">
        {response ? (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-900/50 rounded-2xl"
          >
            <div className="prose prose-sm dark:prose-invert max-w-none text-slate-700 dark:text-slate-300">
              <ReactMarkdown>{response}</ReactMarkdown>
            </div>
          </motion.div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center space-y-4 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800">
            <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center shadow-sm">
               <Sparkles className="w-8 h-8 text-indigo-400" />
            </div>
            <p className="text-sm text-slate-400 px-8">
              Tanyakan apa saja! Contoh: "Jika bunga 5% per tahun, berapa total uangku setelah 3 tahun dari modal 1jt?"
            </p>
          </div>
        )}
      </div>

      <div className="relative mt-auto">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ketik soal matematika anda di sini..."
          className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 pr-14 text-sm resize-none focus:ring-2 focus:ring-indigo-500 transition-all outline-none h-24"
        />
        <button
          onClick={solveProblem}
          disabled={loading || !prompt.trim()}
          className="absolute bottom-4 right-4 p-3 bg-indigo-600 text-white rounded-xl shadow-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
}
