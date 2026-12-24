'use client';

import { memo, useMemo } from 'react';
import {
  type CellMap,
  type CellPrimitive,
  evaluateSafe,
  type SheetContext,
} from '@/lib/formula-engine';
import styles from './game.module.css';

interface ExcelCellProps {
  id: string;
  displayValue: string;
  isError: boolean;
  isSelected: boolean;
  isEditable: boolean;
  isSpill: boolean;
  onSelect: (id: string) => void;
}

const ExcelCell = memo(function ExcelCell({
  id,
  displayValue,
  isError,
  isSelected,
  isEditable,
  isSpill,
  onSelect,
}: ExcelCellProps) {
  const cls = [
    styles.cell,
    isEditable ? styles.cellEditable : '',
    isSpill ? styles.cellSpill : '',
    isSelected ? styles.cellSelected : '',
    isError ? styles.cellErr : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <td
      data-id={id}
      className={cls}
      onClick={() => onSelect(id)}
      title={id}
    >
      {displayValue}
    </td>
  );
});

export interface ExcelGridProps {
  cols: string;
  rows: number;
  cells: CellMap;
  spill: Record<string, CellPrimitive>;
  spillErr: Record<string, number>;
  editableSet: Set<string>;
  selected: string;
  onSelect: (id: string) => void;
}

function formatCellValue(v: CellPrimitive): string {
  if (typeof v === 'boolean') return v ? 'TRUE' : 'FALSE';
  if (typeof v === 'number') {
    return Number.isInteger(v) ? String(v) : String(Number(v.toFixed(4)));
  }
  return v;
}

export function ExcelGrid({
  cols,
  rows,
  cells,
  spill,
  spillErr,
  editableSet,
  selected,
  onSelect,
}: ExcelGridProps) {
  const colList = useMemo(() => cols.split(''), [cols]);
  const ctx: SheetContext = useMemo(
    () => ({ cells, spill, spillErr }),
    [cells, spill, spillErr],
  );

  return (
    <div className={styles.tableWrap}>
      <table className={styles.sheet} aria-label="Spreadsheet permainan">
        <thead>
          <tr>
            <th className={styles.rowHdr} aria-hidden="true" />
            {colList.map((c) => (
              <th key={c}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }, (_, idx) => {
            const r = idx + 1;
            return (
              <tr key={r}>
                <th className={styles.rowHdr}>{r}</th>
                {colList.map((c) => {
                  const id = `${c}${r}`;
                  const res = evaluateSafe(id, ctx);
                  const isError = typeof res === 'object' && res !== null && 'err' in res;
                  const displayValue = isError ? res.err : formatCellValue(res);
                  const isSpill = (cells[id] == null || cells[id] === '') && id in spill;
                  return (
                    <ExcelCell
                      key={id}
                      id={id}
                      displayValue={displayValue}
                      isError={isError}
                      isSelected={selected === id}
                      isEditable={editableSet.has(id)}
                      isSpill={isSpill}
                      onSelect={onSelect}
                    />
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
