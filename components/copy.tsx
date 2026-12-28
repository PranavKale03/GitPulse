"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

type Status = "idle" | "copied" | "failed";

export function CopyButton({ text, label, onCopy, disabled }: { text: string; label: string; onCopy?: () => void; disabled?: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    let next: Status = "copied";
    try {
      await navigator.clipboard.writeText(text);
      onCopy?.();
    } catch {
      next = "failed";
    }
    setStatus(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2400);
  }

  return (
    <button type="button" className="copy" data-status={status} disabled={disabled} onClick={copy}>
      {status === "copied" ? <Check aria-hidden size={19} /> : <Copy aria-hidden size={19} />}
      <span aria-live="polite">
        {status === "copied" ? "Copied" : status === "failed" ? "Select and copy" : label}
      </span>
    </button>
  );
}

export function CodeBlock({ code, label = "Copy", wrap }: { code: string; label?: string; wrap?: boolean }) {
  return (
    <div className="code">
      <pre data-wrap={wrap} tabIndex={wrap ? undefined : 0}><code>{code}</code></pre>
      <CopyButton text={code} label={label} />
    </div>
  );
}
