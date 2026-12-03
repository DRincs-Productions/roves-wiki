'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

/** A shell command shown verbatim, with a copy button. */
export function CopyCommand({ command, label }: { command: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable (permissions, insecure context): the command stays selectable.
    }
  }

  return (
    <div className="roves-frame roves-frame--sm flex w-full min-w-0 items-center gap-2 py-1.5 pe-1.5 ps-4 text-left">
      {label && <span className="sr-only">{label}</span>}
      <code className="min-w-0 flex-1 overflow-x-auto [contain:inline-size] whitespace-nowrap font-mono text-sm text-fd-foreground">
        <span aria-hidden="true" className="me-2 select-none text-fd-muted-foreground">
          $
        </span>
        {command}
      </code>
      <button
        type="button"
        onClick={copy}
        className="inline-flex size-8 shrink-0 items-center justify-center rounded-sm text-fd-muted-foreground transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground focus-visible:outline-2 focus-visible:outline-fd-ring"
        aria-label={copied ? 'Copied' : `Copy command: ${command}`}
      >
        {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? 'Command copied to clipboard' : ''}
      </span>
    </div>
  );
}
