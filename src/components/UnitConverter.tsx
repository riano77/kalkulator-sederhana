/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRightLeft, Scale, Ruler, Thermometer } from 'lucide-react';
import { UnitType, Unit } from '../types';

const UNITS: Record<UnitType, Unit[]> = {
  length: [
    { label: 'Meter (m)', value: 'm', ratio: 1 },
    { label: 'Kilometer (km)', value: 'km', ratio: 1000 },
    { label: 'Centimeter (cm)', value: 'cm', ratio: 0.01 },
    { label: 'Millimeter (mm)', value: 'mm', ratio: 0.001 },
    { label: 'Inch (in)', value: 'in', ratio: 0.0254 },
    { label: 'Foot (ft)', value: 'ft', ratio: 0.3048 },
  ],
  weight: [
    { label: 'Killogram (kg)', value: 'kg', ratio: 1000 },
    { label: 'Gram (g)', value: 'g', ratio: 1 },
    { label: 'Milligram (mg)', value: 'mg', ratio: 0.001 },
    { label: 'Pound (lb)', value: 'lb', ratio: 453.592 },
    { label: 'Ounce (oz)', value: 'oz', ratio: 28.3495 },
  ],
  temperature: [
    { label: 'Celsius (°C)', value: 'C', ratio: 1 },
    { label: 'Fahrenheit (°F)', value: 'F', ratio: 1 },
    { label: 'Kelvin (K)', value: 'K', ratio: 1 },
  ],
};

export default function UnitConverter() {
  const [type, setType] = useState<UnitType>('length');
  const [fromValue, setFromValue] = useState<string>('0');
  const [toValue, setToValue] = useState<string>('0');
  const [fromUnit, setFromUnit] = useState<string>(UNITS[type][0].value);
  const [toUnit, setToUnit] = useState<string>(UNITS[type][1].value);

  const convert = (val: string, from: string, to: string, unitType: UnitType) => {
    const numValue = parseFloat(val);
    if (isNaN(numValue)) return '0';

    if (unitType === 'temperature') {
      let celsius = numValue;
      if (from === 'F') celsius = (numValue - 32) * (5 / 9);
      if (from === 'K') celsius = numValue - 273.15;

      let result = celsius;
      if (to === 'F') result = celsius * (9 / 5) + 32;
      if (to === 'K') result = celsius + 273.15;
      return result.toString();
    } else {
      const units = UNITS[unitType];
      const fromRatio = units.find(u => u.value === from)?.ratio || 1;
      const toRatio = units.find(u => u.value === to)?.ratio || 1;
      const baseValue = numValue * fromRatio;
      return (baseValue / toRatio).toString();
    }
  };

  useEffect(() => {
    const currentUnits = UNITS[type];
    setFromUnit(currentUnits[0].value);
    setToUnit(currentUnits[1].value);
  }, [type]);

  useEffect(() => {
    setToValue(convert(fromValue, fromUnit, toUnit, type));
  }, [fromValue, fromUnit, toUnit, type]);

  return (
    <div id="unit-converter" className="p-2 h-full flex flex-col space-y-6">
      <div className="flex gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
        {[
          { icon: Ruler, val: 'length', label: 'Panjang' },
          { icon: Scale, val: 'weight', label: 'Berat' },
          { icon: Thermometer, val: 'temperature', label: 'Suhu' }
        ].map(t => (
          <button
            key={t.val}
            onClick={() => setType(t.val as UnitType)}
            className={`flex-1 flex flex-col items-center gap-1 p-3 rounded-lg transition-all ${
              type === t.val ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-600' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <t.icon className="w-5 h-5" />
            <span className="text-[10px] font-bold uppercase tracking-wider">{t.label}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-col space-y-4">
        {/* From Section */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase ml-2">Dari</label>
          <div className="flex bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-4 rounded-2xl shadow-sm">
            <input
              type="number"
              value={fromValue}
              onChange={(e) => setFromValue(e.target.value)}
              className="flex-1 bg-transparent text-2xl font-bold text-slate-800 dark:text-white outline-none"
            />
            <select
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
              className="bg-slate-50 dark:bg-slate-700 px-3 py-1 rounded-lg text-sm font-semibold outline-none border-none ml-2"
            >
              {UNITS[type].map(u => <option key={u.value} value={u.value}>{u.value}</option>)}
            </select>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="bg-indigo-50 p-2 rounded-full text-indigo-600 animate-pulse">
            <ArrowRightLeft className="w-5 h-5" />
          </div>
        </div>

        {/* To Section */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase ml-2">Ke</label>
          <div className="flex bg-indigo-50/50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-900/50 p-4 rounded-2xl shadow-sm">
            <div className="flex-1 text-2xl font-bold text-indigo-600 dark:text-indigo-400 truncate">
              {parseFloat(toValue).toLocaleString(undefined, { maximumFractionDigits: 6 })}
            </div>
            <select
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value)}
              className="bg-white dark:bg-slate-700 px-3 py-1 rounded-lg text-sm font-semibold outline-none border-none ml-2 shadow-sm"
            >
              {UNITS[type].map(u => <option key={u.value} value={u.value}>{u.value}</option>)}
            </select>
          </div>
        </div>
      </div>
      
      <div className="mt-auto p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
        <p className="text-xs text-slate-400 leading-relaxed text-center italic">
          Konversi satuan dilakukan secara instan berdasarkan nilai input standar internasional.
        </p>
      </div>
    </div>
  );
}
