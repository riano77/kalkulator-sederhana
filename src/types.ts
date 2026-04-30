/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum AppMode {
  CALCULATOR = 'calculator',
  SCIENTIFIC = 'scientific',
  CONVERTER = 'converter',
  HISTORY = 'history',
  AI_SOLVER = 'ai_solver',
  BILL_SPLITTER = 'bill_splitter',
}

export interface CalculationResult {
  id: string;
  expression: string;
  result: string;
  timestamp: number;
}

export type UnitType = 'length' | 'weight' | 'temperature';

export interface Unit {
  label: string;
  value: string;
  ratio: number; // relative to base unit (e.g. meters, grams)
}
