import { describe, expect, it } from 'vitest';
import {
  type CellMap,
  computeSpill,
  evaluateCell,
  evaluateFormula,
  evaluateSafe,
  normF,
  refsInFormula,
  shiftFormula,
  tokenize,
} from './index';

describe('formula-engine', () => {
  it('normalizes smart quotes and semicolons outside quotes/braces', () => {
    expect(normF('=IF(A1>=10;“Ya”;“Tidak”)', true)).toBe('=IF(A1>=10,"Ya","Tidak")');
    expect(normF('={1,2;3,4};5', true)).toBe('={1,2;3,4},5');
  });

  it('tokenizes numbers, percentages, Indonesian booleans, refs, and throws on unknown names', () => {
    expect(tokenize('10% + BENAR + SALAH')).toEqual([
      { k: 'n', v: 0.1 },
      { k: 'o', v: '+' },
      { k: 'b', v: true },
      { k: 'o', v: '+' },
      { k: 'b', v: false },
    ]);
    expect(() => tokenize('UNKNOWN_NAME')).toThrow('#NAME?');
    expect(() => tokenize('"unterminated')).toThrow('#ERROR!');
  });

  it('evaluates arithmetic, precedence, concatenation, and lazy logical functions', () => {
    const cells: CellMap = { A1: 10, A2: 0, B1: 'Apel' };
    expect(evaluateFormula('1+2*3', { cells })).toBe(7);
    expect(evaluateFormula('IF(A2=0,"aman",A1/A2)', { cells })).toBe('aman');
    expect(evaluateFormula('IFERROR(A1/A2,99)', { cells })).toBe(99);
    expect(evaluateFormula('AND(A1>5,B1="Apel")', { cells })).toBe(true);
    expect(evaluateFormula('OR(A1<5,B1="Apel")', { cells })).toBe(true);
    expect(evaluateFormula('"Buah: "&B1', { cells })).toBe('Buah: Apel');
    expect(evaluateFormula('IFS(A1<5,"Kecil",A1>=10,"Besar")', { cells })).toBe('Besar');
    expect(evaluateFormula('SWITCH(B1,"Jeruk",1,"Apel",2,0)', { cells })).toBe(2);
  });

  it('evaluates aggregations, wildcards, and multi-criteria functions', () => {
    const cells: CellMap = {
      A1: 'Apel Merah', B1: 10, C1: 'Jkt',
      A2: 'Apel Hijau', B2: 20, C2: 'Bdg',
      A3: 'Jeruk', B3: 30, C3: 'Jkt',
    };
    expect(evaluateFormula('SUM(B1:B3)', { cells })).toBe(60);
    expect(evaluateFormula('AVERAGE(B1:B3)', { cells })).toBe(20);
    expect(evaluateFormula('COUNTIF(A1:A3,"Apel*")', { cells })).toBe(2);
    expect(evaluateFormula('SUMIF(A1:A3,"Apel*",B1:B3)', { cells })).toBe(30);
    expect(evaluateFormula('SUMIFS(B1:B3,A1:A3,"Apel*",C1:C3,"Jkt")', { cells })).toBe(10);
    expect(evaluateFormula('COUNTIFS(C1:C3,"Jkt",B1:B3,">=10")', { cells })).toBe(2);
    expect(evaluateFormula('AVERAGEIFS(B1:B3,C1:C3,"Jkt")', { cells })).toBe(20);
    expect(evaluateFormula('MAXIFS(B1:B3,C1:C3,"Jkt")', { cells })).toBe(30);
    expect(evaluateFormula('MINIFS(B1:B3,C1:C3,"Jkt")', { cells })).toBe(10);
  });

  it('evaluates VLOOKUP, HLOOKUP, XLOOKUP, INDEX/MATCH, and named ranges', () => {
    const cells: CellMap = {
      A1: 'K01', B1: 'Pensil', C1: 3000,
      A2: 'K02', B2: 'Buku', C2: 12000,
    };
    expect(evaluateFormula('VLOOKUP("K02",A1:C2,3,FALSE)', { cells })).toBe(12000);
    expect(evaluateFormula('XLOOKUP("K01",A1:A2,B1:B2,"Tidak ada")', { cells })).toBe('Pensil');
    expect(evaluateFormula('XLOOKUP("K99",A1:A2,B1:B2,"Tidak ada")', { cells })).toBe('Tidak ada');
    expect(evaluateFormula('INDEX(B1:B2,MATCH("K02",A1:A2,0))', { cells })).toBe('Buku');
    expect(evaluateFormula('SUM(Harga)', { cells, names: { HARGA: ['C1', 'C2'] } })).toBe(15000);
  });

  it('computes dynamic array spill and flags #SPILL! when blocked', () => {
    const cells: CellMap = {
      A1: 'Apel', A2: 'Jeruk', A3: 'Apel',
      C1: '=UNIQUE(A1:A3)',
    };
    const res = computeSpill(cells);
    expect(res.spill).toEqual({ C2: 'Jeruk' });
    expect(evaluateCell('C1', { cells, ...res })).toBe('Apel');
    expect(evaluateCell('C2', { cells, ...res })).toBe('Jeruk');

    const blocked: CellMap = { ...cells, C2: 'Isi' };
    const blockedRes = computeSpill(blocked);
    expect(blockedRes.spillErr.C1).toBe(1);
    expect(evaluateSafe('C1', { cells: blocked, ...blockedRes })).toEqual({ err: '#SPILL!' });
  });

  it('evaluates FILTER and SORT dynamic arrays', () => {
    const cells: CellMap = {
      A1: 'Budi', B1: 30,
      A2: 'Andi', B2: 10,
      A3: 'Cici', B3: 20,
      D1: '=SORT(A1:B3,2,1)',
    };
    const res = computeSpill(cells);
    expect(evaluateCell('D1', { cells, ...res })).toBe('Andi');
    expect(res.spill.D2).toBe('Cici');
    expect(res.spill.E3).toBe(30);
    expect(() => evaluateFormula('FILTER(A1:A3,B1:B3>99)', { cells })).toThrow('#CALC!');
  });

  it('evaluates text, math, rounding, and date functions', () => {
    const cells: CellMap = {};
    expect(evaluateFormula('PROPER(TRIM("  admin   excel "))', { cells })).toBe('Admin Excel');
    expect(evaluateFormula('TEXTJOIN("-",TRUE,"a","","b")', { cells })).toBe('a-b');
    expect(evaluateFormula('ROUND(1.235,2)', { cells })).toBe(1.24);
    expect(evaluateFormula('MOD(10,3)', { cells })).toBe(1);
    expect(evaluateFormula('DATEDIF(DATE(2026,1,1),DATE(2026,1,11),"D")', { cells })).toBe(10);
    expect(evaluateFormula('TEXT(DATE(2026,12,24),"dd mmmm yyyy")', { cells })).toBe('24 Desember 2026');
    expect(evaluateFormula('TEXT(12500,"Rp#,##0")', { cells })).toBe('Rp12.500');
  });

  it('guards against circular references (depth > 30) and division by zero', () => {
    const circular: CellMap = { A1: '=A2', A2: '=A1' };
    expect(evaluateSafe('A1', { cells: circular })).toEqual({ err: '#REF!' });
    expect(evaluateSafe('A1', { cells: { A1: '=1/0' } })).toEqual({ err: '#DIV/0!' });
  });

  it('shifts relative references and extracts dependencies', () => {
    expect(shiftFormula('=SUM(A1:A3)+$B$1+"A1"', 2)).toBe('=SUM(A3:A5)+$B$1+"A1"');
    expect([...refsInFormula('=SUM(A1:A2)+$C$3+"Z9"')].sort()).toEqual(['A1', 'A2', 'C3']);
  });
});
