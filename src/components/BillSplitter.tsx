/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Users, Receipt, Percent, Wallet } from 'lucide-react';

export default function BillSplitter() {
  const [billAmount, setBillAmount] = useState<string>('0');
  const [personCount, setPersonCount] = useState<number>(1);
  const [tipPercentage, setTipPercentage] = useState<number>(10);

  const totalTip = (parseFloat(billAmount) * tipPercentage) / 100;
  const totalBill = parseFloat(billAmount) + totalTip;
  const perPerson = totalBill / (personCount || 1);

  return (
    <div id="bill-splitter" className="flex flex-col h-full space-y-6 p-2">
      <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-6 rounded-[2rem] text-white shadow-xl shadow-indigo-200 dark:shadow-none">
        <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">Total Per Orang</p>
        <h2 className="text-4xl font-black truncate">
          Rp {perPerson.toLocaleString('id-ID', { maximumFractionDigits: 0 })}
        </h2>
        <div className="mt-4 pt-4 border-t border-white/20 flex justify-between text-xs font-medium opacity-90">
          <span>Total Tagihan: Rp {totalBill.toLocaleString('id-ID', { maximumFractionDigits: 0 })}</span>
          <span>Tip: Rp {totalTip.toLocaleString('id-ID', { maximumFractionDigits: 0 })}</span>
        </div>
      </div>

      <div className="space-y-4">
        {/* Bill Input */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-slate-400 ml-2">
            <Receipt className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase">Total Tagihan</span>
          </div>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">Rp</span>
            <input
              type="number"
              value={billAmount}
              onChange={(e) => setBillAmount(e.target.value)}
              className="w-full bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-4 pl-12 text-xl font-bold text-slate-800 dark:text-white focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
            />
          </div>
        </div>

        {/* People Count */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-slate-400 ml-2">
            <Users className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase">Jumlah Orang</span>
          </div>
          <div className="flex items-center gap-4 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-4 rounded-2xl">
            <button 
              onClick={() => setPersonCount(Math.max(1, personCount - 1))}
              className="w-10 h-10 flex items-center justify-center bg-slate-50 dark:bg-slate-700 rounded-xl hover:bg-indigo-50 text-slate-600 transition-all"
            >-</button>
            <span className="flex-1 text-center text-xl font-bold text-slate-800 dark:text-white">{personCount}</span>
            <button 
              onClick={() => setPersonCount(personCount + 1)}
              className="w-10 h-10 flex items-center justify-center bg-slate-50 dark:bg-slate-700 rounded-xl hover:bg-indigo-50 text-slate-600 transition-all"
            >+</button>
          </div>
        </div>

        {/* Tip Percentage */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-slate-400 ml-2">
            <Percent className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase">Persentase Tip (%)</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[0, 5, 10, 15].map(pct => (
              <button
                key={pct}
                onClick={() => setTipPercentage(pct)}
                className={`py-3 rounded-xl text-sm font-bold transition-all ${
                  tipPercentage === pct 
                  ? 'bg-indigo-600 text-white shadow-md scale-105' 
                  : 'bg-white dark:bg-slate-800 text-slate-400 border border-slate-100 dark:border-slate-700 hover:bg-slate-50'
                }`}
              >
                {pct}%
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-auto p-4 bg-amber-50 dark:bg-amber-900/20 rounded-2xl border border-amber-100 dark:border-amber-900/30 flex items-start gap-3">
        <Wallet className="w-5 h-5 text-amber-500 mt-1" />
        <p className="text-[10px] text-amber-700 dark:text-amber-400 leading-relaxed italic">
          Tip biasanya dihitung dari total sebelum pajak. Gunakan kalkulator ini untuk kemudahan saat makan bersama.
        </p>
      </div>
    </div>
  );
}
