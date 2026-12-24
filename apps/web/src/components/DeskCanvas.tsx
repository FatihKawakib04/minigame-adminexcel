'use client';

import { useRef, useState } from 'react';
import {
  clampDeskPos,
  DESK_ITEMS,
  type DeskLayoutMap,
  getNextDeskSpot,
} from '@/data/game-extras';
import type { SoundKind } from '@/lib/audio';
import styles from './game.module.css';

export interface DeskCanvasProps {
  coins: number;
  owned: Record<string, number>;
  layout: DeskLayoutMap;
  onSound: (kind: SoundKind) => void;
  onBuy: (id: string, price: number) => void;
  onUpdateLayout: (next: DeskLayoutMap) => void;
}

const MAX_DESK_ITEMS = 10;

export function DeskCanvas({
  coins,
  owned,
  layout,
  onSound,
  onBuy,
  onUpdateLayout,
}: DeskCanvasProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [dragging, setDragging] = useState<string | null>(null);
  const [tab, setTab] = useState<'laci' | 'toko'>('toko');
  const draggingRef = useRef<string | null>(null);
  const dragOffset = useRef<{ dx: number; dy: number }>({ dx: 0, dy: 0 });

  const placedIds = Object.keys(layout)
    .filter((id) => owned[id] && DESK_ITEMS.some((d) => d.id === id))
    .sort((a, b) => (layout[a]?.[1] ?? 0) - (layout[b]?.[1] ?? 0));

  const itemById = (id: string) => DESK_ITEMS.find((d) => d.id === id);

  const handlePointerDown = (id: string, e: React.PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    e.preventDefault();
    e.stopPropagation();
    const rect = stage.getBoundingClientRect();
    const cur = layout[id] ?? [50, 60, 0];
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    dragOffset.current = { dx: cur[0] - px, dy: cur[1] - py };
    draggingRef.current = id;
    setSelected(id);
    setDragging(id);
    try {
      stage.setPointerCapture?.(e.pointerId);
    } catch {
      // Ignore synthetic pointer capture errors.
    }
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const id = draggingRef.current;
    if (!id || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100 + dragOffset.current.dx;
    const py = ((e.clientY - rect.top) / rect.height) * 100 + dragOffset.current.dy;
    const [cx, cy] = clampDeskPos(px, py);
    const cur = layout[id] ?? [cx, cy, 0];
    if (cx !== cur[0] || cy !== cur[1]) {
      onUpdateLayout({ ...layout, [id]: [cx, cy, cur[2]] });
    }
  };

  const handlePointerUp = () => {
    if (draggingRef.current) {
      draggingRef.current = null;
      setDragging(null);
      onSound('tap');
    }
  };

  const handleTogglePlace = (id: string) => {
    if (layout[id]) {
      const next = { ...layout };
      delete next[id];
      if (selected === id) setSelected(null);
      onUpdateLayout(next);
      onSound('tap');
      return;
    }
    if (placedIds.length >= MAX_DESK_ITEMS) return;
    const spot = getNextDeskSpot(layout);
    onUpdateLayout({ ...layout, [id]: spot });
    setSelected(id);
    onSound('coin');
  };

  const handleFlip = () => {
    if (!selected || !layout[selected]) return;
    const [x, y, f] = layout[selected];
    onUpdateLayout({ ...layout, [selected]: [x, y, f ? 0 : 1] });
    onSound('tap');
  };

  const handleRemoveSelected = () => {
    if (!selected || !layout[selected]) return;
    const next = { ...layout };
    delete next[selected];
    setSelected(null);
    onUpdateLayout(next);
    onSound('tap');
  };

  const handleTidy = () => {
    const next: DeskLayoutMap = {};
    for (const id of placedIds) {
      next[id] = getNextDeskSpot(next);
    }
    onUpdateLayout(next);
    onSound('ok');
  };

  return (
    <div className={styles.deskWrap}>
      <div className={styles.deskFormula}>
        <code>=MEJA(&quot;Meja Kerjaku&quot;)</code>
        <span>
          {placedIds.length}/{MAX_DESK_ITEMS} barang · Koin: <b>{coins}</b>
        </span>
      </div>

      <div
        ref={stageRef}
        id="mjStage"
        className={styles.deskStage}
        aria-label="Kanvas meja kerja interaktif"
        onPointerMove={handleStagePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onClick={() => setSelected(null)}
      >
        <div className={styles.deskSurface} aria-hidden="true" />
        <div className={styles.deskFront} aria-hidden="true" />
        {placedIds.map((id, idx) => {
          const item = itemById(id);
          if (!item) return null;
          const [x, y, flip] = layout[id];
          const isSel = selected === id;
          const isDrag = dragging === id;
          return (
            <div
              key={id}
              data-mj={id}
              role="button"
              tabIndex={0}
              aria-label={item.name}
              className={`${styles.deskItem} ${isSel ? styles.deskItemSel : ''} ${isDrag ? styles.deskItemDrag : ''}`}
              style={{
                left: `${x}%`,
                top: `${y}%`,
                width: `${Math.round(item.size * 0.78)}px`,
                height: `${Math.round(item.size * 0.78)}px`,
                zIndex: Math.round(y) * 2 + idx,
                transform: `translate(-50%, -88%) ${flip ? 'scaleX(-1)' : ''} ${isDrag ? 'scale(1.08)' : ''}`,
              }}
              onPointerDown={(e) => handlePointerDown(id, e)}
              onClick={(e) => {
                e.stopPropagation();
                setSelected(id);
              }}
            >
              <span className={styles.deskShadow} aria-hidden="true" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={item.name}
                draggable={false}
                style={item.filter ? { filter: item.filter } : undefined}
              />
            </div>
          );
        })}
        {placedIds.length === 0 && (
          <div className={styles.deskEmpty}>
            Geser & susun barang dari tab Laci atau beli di Toko 👇
          </div>
        )}
      </div>

      <div className={styles.deskTools}>
        <button type="button" className={tab === 'toko' ? styles.btnCheck : styles.btnGhost} onClick={() => setTab('toko')}>
          Toko ({DESK_ITEMS.length})
        </button>
        <button type="button" className={tab === 'laci' ? styles.btnCheck : styles.btnGhost} onClick={() => setTab('laci')}>
          Laci ({Object.keys(owned).length})
        </button>
        {selected && layout[selected] && (
          <>
            <button type="button" className={styles.btnGhost} onClick={handleFlip}>
              Balik
            </button>
            <button type="button" className={styles.btnGhost} onClick={handleRemoveSelected}>
              Simpan
            </button>
          </>
        )}
        {placedIds.length > 1 && (
          <button type="button" className={styles.btnGhost} onClick={handleTidy}>
            Rapikan
          </button>
        )}
      </div>

      {tab === 'toko' ? (
        <div className={styles.itemGrid}>
          {DESK_ITEMS.map((item) => {
            const isOwned = Boolean(owned[item.id]);
            const isPlaced = Boolean(layout[item.id]);
            const canAfford = coins >= item.price;
            return (
              <div key={item.id} className={styles.shopCard}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.name}
                  className={styles.shopImg}
                  style={item.filter ? { filter: item.filter } : undefined}
                />
                <strong>{item.name}</strong>
                <small>{item.desc}</small>
                {isOwned ? (
                  <button
                    type="button"
                    className={isPlaced ? styles.btnGhost : styles.btnCheck}
                    onClick={() => handleTogglePlace(item.id)}
                  >
                    {isPlaced ? 'Di meja ✓' : 'Taruh'}
                  </button>
                ) : (
                  <button
                    type="button"
                    className={styles.btnCheck}
                    disabled={!canAfford}
                    onClick={() => onBuy(item.id, item.price)}
                  >
                    Beli ({item.price})
                  </button>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className={styles.itemGrid}>
          {DESK_ITEMS.filter((item) => owned[item.id]).length === 0 ? (
            <p className={styles.muted}>Laci masih kosong. Beli barang dulu di Toko.</p>
          ) : (
            DESK_ITEMS.filter((item) => owned[item.id]).map((item) => {
              const isPlaced = Boolean(layout[item.id]);
              return (
                <div key={item.id} className={styles.shopCard}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className={styles.shopImg}
                    style={item.filter ? { filter: item.filter } : undefined}
                  />
                  <strong>{item.name}</strong>
                  <button
                    type="button"
                    className={isPlaced ? styles.btnGhost : styles.btnCheck}
                    onClick={() => handleTogglePlace(item.id)}
                  >
                    {isPlaced ? 'Angkat' : 'Taruh'}
                  </button>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
