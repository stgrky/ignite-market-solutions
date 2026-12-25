"use client";

import { useCallback, useEffect, useRef } from "react";

/**
 * A field people never see and the time the form took, sent with a submission
 * for lib/spam.ts to weigh. Shared by all three forms that post to /api/contact.
 */
export function useBotTrap() {
  const input = useRef<HTMLInputElement>(null);
  const openedAt = useRef<number | null>(null);

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  const readTrap = useCallback(
    () => ({
      hp: input.current?.value || undefined,
      elapsedMs: openedAt.current === null ? undefined : Date.now() - openedAt.current,
    }),
    [],
  );

  // Off-screen rather than display:none, which bots check for. The name is one
  // no browser autofills, so a real visitor cannot trip it by accident.
  const trap = (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <input ref={input} type="text" name="hp_note" tabIndex={-1} autoComplete="off" defaultValue="" />
    </div>
  );

  return { trap, readTrap };
}
