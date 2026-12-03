'use client';

import { type KeyboardEvent, type ReactNode, useId, useRef, useState } from 'react';

export interface StackTab {
  id: string;
  label: string;
  icon: ReactNode;
  content: ReactNode;
}

/** WAI-ARIA tabs with a roving tabindex: Left/Right (wrapping), Home and End move and activate. */
export function StackTabs({ tabs, label }: { tabs: StackTab[]; label: string }) {
  const [selected, setSelected] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const last = tabs.length - 1;
    const next = {
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowLeft: selected === 0 ? last : selected - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    refs.current[next]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="flex flex-wrap gap-2">
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${baseId}-tab-${tab.id}`}
            aria-selected={i === selected}
            aria-controls={`${baseId}-panel-${tab.id}`}
            tabIndex={i === selected ? 0 : -1}
            onClick={() => setSelected(i)}
            className="roves-frame roves-frame--sm roves-frame--interactive inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-fd-muted-foreground aria-selected:text-fd-foreground"
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, i) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${baseId}-panel-${tab.id}`}
          aria-labelledby={`${baseId}-tab-${tab.id}`}
          hidden={i !== selected}
          tabIndex={0}
          className="roves-frame mt-4 p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fd-ring sm:p-8"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
