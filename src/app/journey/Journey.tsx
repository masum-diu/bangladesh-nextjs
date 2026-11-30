'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Markup from './Markup';
import { startJourney } from './engine';

export default function Journey() {
  const [dark, setDark] = useState(true);
  const darkRef = useRef(true);
  darkRef.current = dark;

  useEffect(() => {
    const root = document.getElementById('root');
    if (!root) return;
    const stop = startJourney(root, () => darkRef.current);
    return stop;
  }, []);

  const onToggle = useCallback(() => {
    setDark((d) => !d);
    setTimeout(() => window.dispatchEvent(new Event('resize')), 0);
  }, []);

  const v = {
    fg: dark ? '#FFFFFF' : '#0A2A20',
    dim2: dark ? 'rgba(255,255,255,.5)' : 'rgba(10,42,32,.45)',
    dim: dark ? 'rgba(255,255,255,.28)' : 'rgba(10,42,32,.28)',
    line: dark ? 'rgba(255,255,255,.18)' : 'rgba(10,42,32,.18)',
    glass: dark ? 'rgba(255,255,255,.08)' : 'rgba(10,42,32,.05)',
    halo: dark ? 'rgba(255,255,255,.06)' : 'rgba(10,42,32,.05)',
    halo2: dark ? 'rgba(255,255,255,.03)' : 'rgba(10,42,32,.025)',
    kk: dark ? '#FF9AA6' : '#C21A31',
    bgs: dark ? '#012A1F' : '#F5F1E8',
    themeLabel: dark ? 'লাইট মোড' : 'ডার্ক মোড',
    onToggle,
  };

  return <Markup v={v} />;
}
