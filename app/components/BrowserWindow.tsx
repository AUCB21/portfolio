import type { ReactNode } from 'react';

/** Browser-window frame (traffic lights + URL label) around a preview. Fills its parent's height. */
export function BrowserWindow({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="flex h-full flex-col">
      <div className="grid h-8 flex-none grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-line bg-mut40 px-4">
        <div className="flex gap-2" aria-hidden="true">
          <span className="size-3 rounded-full bg-[#ef4444]" />
          <span className="size-3 rounded-full bg-[#eab308]" />
          <span className="size-3 rounded-full bg-[#22c55e]" />
        </div>
        <span className="min-w-0 truncate text-xs font-medium text-mut">{url}</span>
        <span />
      </div>
      <div className="relative flex-1 overflow-hidden">{children}</div>
    </div>
  );
}
