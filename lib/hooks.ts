'use client';

import { useEffect, useState } from 'react';

/**
 * Verfolgt, welcher Abschnitt gerade im Sichtfeld liegt, damit die Navigation ihn
 * hervorheben kann. Beobachtet ein schmales Band in der Mitte des Viewports und
 * behält den letzten Treffer, solange kein neuer Abschnitt eintritt.
 */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState('');

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const first = ids.find((id) => visible.has(id));
        if (first) setActive(first);
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
