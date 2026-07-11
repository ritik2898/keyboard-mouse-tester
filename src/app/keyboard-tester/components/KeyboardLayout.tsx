'use client';

import React from 'react';
import { KeyState } from './KeyboardTesterClient';

interface KeyboardLayoutProps {
  keyStates: Record<string, KeyState>;
}

interface KeyDef {
  code: string;
  label: string;
  label2?: string;
  width?: number; // relative units (1 = 1u)
}

type RowDef = KeyDef[];

const rows: RowDef[] = [
  // Function row
  [
    { code: 'Escape', label: 'Esc', width: 1 },
    { code: 'F1', label: 'F1' },
    { code: 'F2', label: 'F2' },
    { code: 'F3', label: 'F3' },
    { code: 'F4', label: 'F4' },
    { code: 'F5', label: 'F5' },
    { code: 'F6', label: 'F6' },
    { code: 'F7', label: 'F7' },
    { code: 'F8', label: 'F8' },
    { code: 'F9', label: 'F9' },
    { code: 'F10', label: 'F10' },
    { code: 'F11', label: 'F11' },
    { code: 'F12', label: 'F12' },
    { code: 'Delete', label: 'Del' },
  ],
  // Number row
  [
    { code: 'Backquote', label: '`', label2: '~' },
    { code: 'Digit1', label: '1', label2: '!' },
    { code: 'Digit2', label: '2', label2: '@' },
    { code: 'Digit3', label: '3', label2: '#' },
    { code: 'Digit4', label: '4', label2: '$' },
    { code: 'Digit5', label: '5', label2: '%' },
    { code: 'Digit6', label: '6', label2: '^' },
    { code: 'Digit7', label: '7', label2: '&' },
    { code: 'Digit8', label: '8', label2: '*' },
    { code: 'Digit9', label: '9', label2: '(' },
    { code: 'Digit0', label: '0', label2: ')' },
    { code: 'Minus', label: '-', label2: '_' },
    { code: 'Equal', label: '=', label2: '+' },
    { code: 'Backspace', label: 'Backspace', width: 2 },
  ],
  // QWERTY row
  [
    { code: 'Tab', label: 'Tab', width: 1.5 },
    { code: 'KeyQ', label: 'Q' },
    { code: 'KeyW', label: 'W' },
    { code: 'KeyE', label: 'E' },
    { code: 'KeyR', label: 'R' },
    { code: 'KeyT', label: 'T' },
    { code: 'KeyY', label: 'Y' },
    { code: 'KeyU', label: 'U' },
    { code: 'KeyI', label: 'I' },
    { code: 'KeyO', label: 'O' },
    { code: 'KeyP', label: 'P' },
    { code: 'BracketLeft', label: '[', label2: '{' },
    { code: 'BracketRight', label: ']', label2: '}' },
    { code: 'Backslash', label: '\\', label2: '|', width: 1.5 },
  ],
  // Home row
  [
    { code: 'CapsLock', label: 'Caps', width: 1.75 },
    { code: 'KeyA', label: 'A' },
    { code: 'KeyS', label: 'S' },
    { code: 'KeyD', label: 'D' },
    { code: 'KeyF', label: 'F' },
    { code: 'KeyG', label: 'G' },
    { code: 'KeyH', label: 'H' },
    { code: 'KeyJ', label: 'J' },
    { code: 'KeyK', label: 'K' },
    { code: 'KeyL', label: 'L' },
    { code: 'Semicolon', label: ';', label2: ':' },
    { code: 'Quote', label: "'", label2: '"' },
    { code: 'Enter', label: 'Enter', width: 2.25 },
  ],
  // Shift row
  [
    { code: 'ShiftLeft', label: 'Shift', width: 2.25 },
    { code: 'KeyZ', label: 'Z' },
    { code: 'KeyX', label: 'X' },
    { code: 'KeyC', label: 'C' },
    { code: 'KeyV', label: 'V' },
    { code: 'KeyB', label: 'B' },
    { code: 'KeyN', label: 'N' },
    { code: 'KeyM', label: 'M' },
    { code: 'Comma', label: ',', label2: '<' },
    { code: 'Period', label: '.', label2: '>' },
    { code: 'Slash', label: '/', label2: '?' },
    { code: 'ShiftRight', label: 'Shift', width: 2.75 },
  ],
  // Bottom row
  [
    { code: 'ControlLeft', label: 'Ctrl', width: 1.25 },
    { code: 'MetaLeft', label: 'Win', width: 1.25 },
    { code: 'AltLeft', label: 'Alt', width: 1.25 },
    { code: 'Space', label: '', width: 6.25 },
    { code: 'AltRight', label: 'Alt', width: 1.25 },
    { code: 'MetaRight', label: 'Fn', width: 1.25 },
    { code: 'ContextMenu', label: '☰', width: 1.25 },
    { code: 'ControlRight', label: 'Ctrl', width: 1.25 },
  ],
];

const KEY_UNIT = 42; // px per 1u
const KEY_GAP = 4;

export default function KeyboardLayout({ keyStates }: KeyboardLayoutProps) {
  const getKeyClass = (code: string): string => {
    const state = keyStates[code];
    if (!state) return 'key-cap';
    if (state.isChatter) return 'key-cap key-cap-chatter';
    if (state.isPressed) return 'key-cap key-cap-pressed';
    if (state.chatterCount > 0) return 'key-cap key-cap-chatter';
    return 'key-cap';
  };

  return (
    <div
      className="p-5 rounded-xl overflow-x-auto"
      style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>
          Visual Keyboard Layout
        </h3>
        <div className="flex items-center gap-4 text-xs" style={{ color: 'var(--muted-foreground)' }}>
          {[
            { color: 'var(--primary)', label: 'Pressed' },
            { color: 'var(--warning)', label: 'Held' },
            { color: 'var(--danger)', label: 'Chatter' },
          ].map((item) => (
            <div key={`legend-${item.label}`} className="flex items-center gap-1.5">
              <span
                className="w-3 h-3 rounded-sm"
                style={{ background: item.color }}
              />
              {item.label}
            </div>
          ))}
        </div>
      </div>

      <div className="min-w-[700px]">
        {rows.map((row, rowIdx) => (
          <div
            key={`kbd-row-${rowIdx}`}
            className="flex items-center mb-1"
            style={{ gap: `${KEY_GAP}px` }}
          >
            {row.map((key) => {
              const width = (key.width ?? 1) * KEY_UNIT + ((key.width ?? 1) - 1) * KEY_GAP;
              const state = keyStates[key.code];
              const isHeld = state?.isPressed && (Date.now() - state.pressTime) > 500;
              const isChatter = state?.chatterCount > 0;
              const isPressed = state?.isPressed;

              let extraClass = '';
              if (isChatter && !isPressed) extraClass = 'key-cap-chatter';
              else if (isPressed) extraClass = 'key-cap-pressed';

              return (
                <div
                  key={`key-${key.code}`}
                  className={`key-cap ${extraClass} flex flex-col items-center justify-center relative select-none`}
                  style={{
                    width: `${width}px`,
                    height: `${KEY_UNIT}px`,
                    flexShrink: 0,
                  }}
                  title={`${key.code} — ${state?.pressCount ?? 0} presses${state?.chatterCount ? ` — ⚠ ${state.chatterCount} chatter` : ''}`}
                >
                  {key.label2 && (
                    <span
                      className="text-center leading-none"
                      style={{
                        fontSize: '9px',
                        color: isPressed ? 'rgba(0,0,0,0.7)' : 'var(--muted-foreground)',
                        lineHeight: 1,
                        marginBottom: '1px',
                      }}
                    >
                      {key.label2}
                    </span>
                  )}
                  <span
                    className="font-mono font-semibold text-center leading-none truncate px-1"
                    style={{
                      fontSize: key.label.length > 4 ? '9px' : key.label.length > 2 ? '10px' : '12px',
                      color: isPressed ? '#0a0e1a' : isChatter && !isPressed ? '#ffffff' : 'var(--foreground)',
                    }}
                  >
                    {key.label || ''}
                  </span>
                  {state && state.pressCount > 0 && !isPressed && (
                    <span
                      className="absolute bottom-0.5 right-1 text-center"
                      style={{ fontSize: '7px', color: isChatter ? 'rgba(255,255,255,0.7)' : 'var(--muted-foreground)' }}
                    >
                      {state.pressCount}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* N-Key Rollover indicator */}
      <div
        className="mt-4 flex items-center gap-2 px-3 py-2 rounded-lg text-xs"
        style={{ background: 'var(--muted)', color: 'var(--muted-foreground)' }}
      >
        <span className="font-mono" style={{ color: 'var(--primary)' }}>
          Press multiple keys simultaneously to test N-Key Rollover
        </span>
      </div>
    </div>
  );
}